"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ConsentCheckbox } from "@/components/compliance/consent-checkbox";
import { FormPrivacyDisclosure } from "@/components/compliance/form-privacy-disclosure";
import { MagneticButton } from "@/components/motion";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { MOTION_EASE, MOTION_TIMING } from "@/lib/motion";
import { Button, Input, Label, Textarea } from "@/components/ui";
import {
  contactSchema,
  type ContactFormValues,
} from "@/validations/contact";

interface SubmissionState {
  type: "success" | "error";
  message: string;
}

const DRAFT_STORAGE_KEY = "pavandev-contact-draft";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

/**
 * Validated contact form with React Hook Form, Zod, Cloudflare Turnstile,
 * honeypot spam protection, and login draft preservation.
 */
export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<SubmissionState | null>(null);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetKey, setResetKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      turnstileToken: "",
      consentAccepted: false,
      website: "",
    },
  });

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as Partial<ContactFormValues>;
      if (draft.name) setValue("name", draft.name);
      if (draft.email) setValue("email", draft.email);
      if (draft.subject) setValue("subject", draft.subject);
      if (draft.message) setValue("message", draft.message);
    } catch {
      // Ignore malformed draft
    }
  }, [setValue]);

  const handleTurnstileVerify = useCallback(
    (token: string) => {
      setCaptchaError(null);
      setTurnstileToken(token);
      setValue("turnstileToken", token, { shouldValidate: true });
    },
    [setValue],
  );

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
    setValue("turnstileToken", "", { shouldValidate: false });
    setCaptchaError("CAPTCHA verification expired. Please verify again.");
  }, [setValue]);

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken("");
    setValue("turnstileToken", "", { shouldValidate: false });
    setCaptchaError(
      "CAPTCHA verification failed. Please retry the verification.",
    );
  }, [setValue]);

  const resetCaptcha = useCallback(() => {
    setTurnstileToken("");
    setValue("turnstileToken", "", { shouldValidate: false });
    setResetKey((prev) => prev + 1);
  }, [setValue]);

  async function onSubmit(values: ContactFormValues) {
    if (isSubmitting) return;
    setStatus(null);
    setCaptchaError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.status === 401 || data.code === "UNAUTHENTICATED") {
        try {
          window.sessionStorage.setItem(
            DRAFT_STORAGE_KEY,
            JSON.stringify({
              name: values.name,
              email: values.email,
              subject: values.subject,
              message: values.message,
            }),
          );
        } catch {
          // Ignore storage error
        }
        router.push("/login?next=/contact");
        return;
      }

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          message:
            data.message || "Unable to send your message. Please try again.",
        });
        resetCaptcha();
        return;
      }

      try {
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage error
      }

      setStatus({
        type: "success",
        message: data.message || "Your message has been sent successfully.",
      });
      reset();
      resetCaptcha();
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again or use direct email.",
      });
      resetCaptcha();
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot field hidden from users and assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name" required>
            Name
          </Label>
          <Input
            id="contact-name"
            placeholder="Your name"
            autoComplete="name"
            error={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email" required>
            Email
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            error={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-subject" required>
          Subject
        </Label>
        <Input
          id="contact-subject"
          placeholder="What is this about?"
          error={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          {...register("subject")}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            role="alert"
            className="text-xs text-destructive"
          >
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message" required>
          Message
        </Label>
        <Textarea
          id="contact-message"
          placeholder="Write your message..."
          error={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="text-xs text-destructive"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        {TURNSTILE_SITE_KEY ? (
          <TurnstileWidget
            siteKey={TURNSTILE_SITE_KEY}
            resetKey={resetKey}
            onVerify={handleTurnstileVerify}
            onExpire={handleTurnstileExpire}
            onError={handleTurnstileError}
          />
        ) : (
          <p role="alert" className="text-xs text-destructive">
            CAPTCHA is not configured.
          </p>
        )}
        {(captchaError || errors.turnstileToken) && (
          <p role="alert" className="text-xs text-destructive">
            {captchaError || errors.turnstileToken?.message}
          </p>
        )}
      </div>

      <FormPrivacyDisclosure
        purpose="Your contact details and message are processed solely to respond to your inquiry."
        dataCollected="Name, email, subject, message, and anti-spam verification."
        retention="Retained until your inquiry is resolved or deleted upon request."
      />

      <ConsentCheckbox
        id="contact-consent"
        error={errors.consentAccepted?.message}
        label={
          <>
            I consent to Aahir Pavan Yadav (pavandev.in) processing my contact
            details to respond to this inquiry in accordance with the{" "}
            <Link href="/privacy" className="font-medium text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </>
        }
        {...register("consentAccepted")}
      />

      <AnimatePresence mode="wait">
        {status && (
          <motion.div
            key={status.type + status.message}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: MOTION_TIMING.fast, ease: MOTION_EASE }}
            role={status.type === "error" ? "alert" : "status"}
            className={`flex items-start gap-2 rounded-md border px-3 py-2.5 text-sm ${
              status.type === "success"
                ? "border-success/30 bg-surface-subtle text-foreground"
                : "border-destructive/40 bg-surface-subtle text-destructive"
            }`}
          >
            {status.type === "success" && (
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
            )}
            <span>{status.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-1">
        <MagneticButton>
          <Button
            type="submit"
            disabled={isSubmitting || !turnstileToken || !TURNSTILE_SITE_KEY}
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </MagneticButton>
      </div>
    </form>
  );
}
