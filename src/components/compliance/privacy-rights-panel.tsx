"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, FileCheck2, Send, ShieldAlert } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Label,
  Text,
  Textarea,
} from "@/components/ui";
import {
  CONSENT_PURPOSE_LABELS,
  type ConsentPurpose,
} from "@/lib/compliance";

interface ConsentRecordRow {
  id: string;
  purpose: ConsentPurpose;
  granted: boolean;
  policy_version: string;
  source: string;
  created_at: string;
}

interface PrivacyRequestRow {
  id: string;
  request_type: "access" | "correction" | "erasure" | "grievance";
  status: "open" | "in_review" | "completed" | "rejected";
  details: string;
  admin_notes: string | null;
  created_at: string;
}

const REQUEST_TYPE_LABELS: Record<
  PrivacyRequestRow["request_type"],
  string
> = {
  access: "Data Access / Summary",
  correction: "Data Correction",
  erasure: "Account & Data Deletion (Erasure)",
  grievance: "Privacy Grievance",
};

/**
 * Authenticated Data Principal Privacy Rights & Consent Management dashboard.
 */
export function PrivacyRightsPanel() {
  const [consents, setConsents] = useState<ConsentRecordRow[]>([]);
  const [requests, setRequests] = useState<PrivacyRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [requestType, setRequestType] =
    useState<PrivacyRequestRow["request_type"]>("access");
  const [details, setDetails] = useState("");
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [updatingConsent, setUpdatingConsent] = useState<string | null>(null);

  async function fetchPrivacyData() {
    const [consentRes, requestRes] = await Promise.all([
      fetch("/api/privacy/consent"),
      fetch("/api/privacy/requests"),
    ]);

    const nextConsents: ConsentRecordRow[] = consentRes.ok
      ? (((await consentRes.json()) as { records?: ConsentRecordRow[] })
          .records ?? [])
      : [];
    const nextRequests: PrivacyRequestRow[] = requestRes.ok
      ? (((await requestRes.json()) as { requests?: PrivacyRequestRow[] })
          .requests ?? [])
      : [];

    return { nextConsents, nextRequests };
  }

  async function refreshPrivacyState() {
    setLoading(true);
    setErrorMessage(null);
    try {
      const { nextConsents, nextRequests } = await fetchPrivacyData();
      setConsents(nextConsents);
      setRequests(nextRequests);
    } catch {
      setErrorMessage("Unable to load privacy records right now.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchPrivacyData()
      .then(({ nextConsents, nextRequests }) => {
        if (!active) return;
        setConsents(nextConsents);
        setRequests(nextRequests);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setErrorMessage("Unable to load privacy records right now.");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function getLatestPurposeState(purpose: ConsentPurpose): boolean | null {
    const match = consents.find((item) => item.purpose === purpose);
    return match ? match.granted : null;
  }

  async function handleToggleConsent(purpose: ConsentPurpose, granted: boolean) {
    setUpdatingConsent(purpose);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/privacy/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purpose,
          granted,
          source: "account_privacy",
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };
      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.message || "Unable to update consent preference.",
        );
        return;
      }
      setStatusMessage(
        granted
          ? "Consent preference granted and logged."
          : "Consent withdrawn and logged.",
      );
      await refreshPrivacyState();
    } catch {
      setErrorMessage("Network error while updating consent preference.");
    } finally {
      setUpdatingConsent(null);
    }
  }

  async function handleSubmitRequest(event: React.FormEvent) {
    event.preventDefault();
    if (submittingRequest) return;
    setStatusMessage(null);
    setErrorMessage(null);

    if (details.trim().length < 10) {
      setErrorMessage(
        "Please enter at least 10 characters describing your privacy request.",
      );
      return;
    }

    setSubmittingRequest(true);
    try {
      const response = await fetch("/api/privacy/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType,
          details: details.trim(),
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };
      if (!response.ok || !result.ok) {
        setErrorMessage(result.message || "Unable to submit privacy request.");
        return;
      }
      setDetails("");
      setStatusMessage(
        "Your privacy rights request has been recorded. We will review and respond via your account email.",
      );
      await refreshPrivacyState();
    } catch {
      setErrorMessage("Network error while submitting privacy request.");
    } finally {
      setSubmittingRequest(false);
    }
  }

  const contactConsent = getLatestPurposeState("contact_inquiry");

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div
          role="status"
          className="rounded-md border border-success/30 bg-surface-subtle px-4 py-3 text-sm text-foreground"
        >
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-destructive/40 bg-surface-subtle px-4 py-3 text-sm text-destructive"
        >
          {errorMessage}
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Your Data Export</CardTitle>
              <CardDescription>
                Download a JSON copy of your profile, contact submissions,
                consent history, and privacy requests.
              </CardDescription>
            </div>
            <a
              href="/api/privacy/export"
              download="pavandev-data-export.json"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-border-strong"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export My Data (JSON)
            </a>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Consent Management</CardTitle>
          <CardDescription>
            Under India&apos;s DPDP Act, 2023, you may withdraw optional
            consent as easily as you gave it. Essential account processing
            remains active while your account exists; to stop all processing,
            request account deletion below.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {(Object.keys(CONSENT_PURPOSE_LABELS) as ConsentPurpose[]).map(
            (purpose) => {
              const info = CONSENT_PURPOSE_LABELS[purpose];
              const state = getLatestPurposeState(purpose);
              return (
                <div
                  key={purpose}
                  className="flex flex-col justify-between gap-3 rounded-md border border-border bg-surface-subtle p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {info.title}
                      </span>
                      <Badge
                        variant={
                          state === false
                            ? "default"
                            : state === true
                              ? "accent"
                              : "outline"
                        }
                      >
                        {state === true
                          ? "Granted"
                          : state === false
                            ? "Withdrawn"
                            : info.withdrawable
                              ? "Not yet recorded"
                              : "Active (Essential)"}
                      </Badge>
                    </div>
                    <Text size="sm" variant="muted">
                      {info.description}
                    </Text>
                  </div>

                  {info.withdrawable ? (
                    <div className="flex shrink-0 gap-2">
                      {contactConsent === true ? (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={updatingConsent === purpose}
                          onClick={() => handleToggleConsent(purpose, false)}
                        >
                          Withdraw Consent
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={updatingConsent === purpose}
                          onClick={() => handleToggleConsent(purpose, true)}
                        >
                          Grant Consent
                        </Button>
                      )}
                    </div>
                  ) : (
                    <Badge variant="outline">Required for Account</Badge>
                  )}
                </div>
              );
            },
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exercise Privacy Rights (DPDP Act, 2023)</CardTitle>
          <CardDescription>
            Submit an access, correction, erasure (account deletion), or
            grievance request. See{" "}
            <Link href="/data-deletion" className="text-accent hover:underline">
              Data Deletion Instructions
            </Link>{" "}
            and{" "}
            <Link href="/grievance" className="text-accent hover:underline">
              Grievance Redressal
            </Link>
            .
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="privacy-request-type" required>
                Request Type
              </Label>
              <select
                id="privacy-request-type"
                value={requestType}
                onChange={(e) =>
                  setRequestType(
                    e.target.value as PrivacyRequestRow["request_type"],
                  )
                }
                className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <option value="access">Data Access / Summary</option>
                <option value="correction">Data Correction</option>
                <option value="erasure">Account &amp; Data Deletion</option>
                <option value="grievance">Privacy Grievance</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="privacy-request-details" required>
                Request Details
              </Label>
              <Textarea
                id="privacy-request-details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe what data you want to access, correct, delete, or your grievance..."
              />
            </div>

            <Button type="submit" disabled={submittingRequest}>
              <Send className="h-4 w-4" aria-hidden="true" />
              {submittingRequest ? "Submitting..." : "Submit Privacy Request"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Request &amp; Consent History</CardTitle>
          <CardDescription>
            Recent privacy requests and consent audit events for your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading ? (
            <Text size="sm" variant="muted">
              Loading privacy records...
            </Text>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Privacy Requests ({requests.length})
                </h3>
                {requests.length === 0 ? (
                  <Text size="sm" variant="muted">
                    No privacy requests submitted yet.
                  </Text>
                ) : (
                  <div className="space-y-2">
                    {requests.map((req) => (
                      <div
                        key={req.id}
                        className="rounded-md border border-border bg-surface-subtle p-3 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-foreground">
                            {REQUEST_TYPE_LABELS[req.request_type]}
                          </span>
                          <Badge variant="outline">{req.status}</Badge>
                        </div>
                        <p className="mt-1 text-foreground-muted">
                          {req.details}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Consent Audit Log ({consents.length})
                </h3>
                {consents.length === 0 ? (
                  <Text size="sm" variant="muted">
                    No consent events recorded yet.
                  </Text>
                ) : (
                  <div className="space-y-1.5">
                    {consents.slice(0, 10).map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-surface-subtle px-3 py-2 text-xs"
                      >
                        <span className="text-foreground">
                          {CONSENT_PURPOSE_LABELS[item.purpose]?.title ??
                            item.purpose}{" "}
                          <span className="text-foreground-subtle">
                            ({item.source} · v{item.policy_version})
                          </span>
                        </span>
                        <Badge
                          variant={item.granted ? "accent" : "default"}
                        >
                          {item.granted ? "Granted" : "Withdrawn"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
