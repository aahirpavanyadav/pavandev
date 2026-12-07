import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export interface FormPrivacyDisclosureProps {
  purpose: string;
  dataCollected: string;
  retention: string;
  compact?: boolean;
}

/**
 * Concise, purpose-specific privacy notice rendered directly at data collection points.
 */
export function FormPrivacyDisclosure({
  purpose,
  dataCollected,
  retention,
  compact = false,
}: FormPrivacyDisclosureProps) {
  return (
    <div
      role="note"
      aria-label="Data collection notice"
      className="rounded-md border border-border bg-surface-subtle px-3.5 py-2.5 text-xs leading-relaxed text-foreground-muted"
    >
      <div className="flex items-start gap-2">
        <ShieldCheck
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p>
            <strong className="font-medium text-foreground">
              Privacy Notice:
            </strong>{" "}
            {purpose}
          </p>
          {!compact && (
            <p>
              <span className="text-foreground">Data:</span> {dataCollected}{" "}
              <span className="text-foreground">Retention:</span> {retention}
            </p>
          )}
          <p>
            Read our{" "}
            <Link
              href="/privacy"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            or{" "}
            <Link
              href="/data-deletion"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              manage/delete your data
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
