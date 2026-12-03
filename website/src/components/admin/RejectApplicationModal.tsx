"use client";

import { useEffect, useState } from "react";
import {
  APPLICATION_REJECTION_ISSUES,
  partnerRejectionNotesRequired,
  type RejectionIssueOption,
} from "@/lib/application-rejection";
import { MultiSelect } from "@/components/admin/MultiSelect";

export type RejectApplicationPayload = {
  reason: string;
  /** Single-select mode (partner applications). */
  issue?: string;
  /** Multi-select mode (member applications), in option order, no duplicates. */
  issues?: string[];
};

export const REJECTION_ISSUES_REQUIRED_MESSAGE = "Select at least one rejection reason.";
export const REJECTION_NOTE_REQUIRED_MESSAGE =
  "Add a note for the applicant. It's required when \u201cOther\u201d is selected.";

type Props = {
  open: boolean;
  saving: boolean;
  error: string | null;
  /** Member applications: require an issue so the app can route to the right screen. */
  includeIssueSelect?: boolean;
  /** Partner applications resubmit on the website, not in the app. */
  issueSelectAudience?: "app" | "website";
  /** Override the default member issues (used for partner application types). */
  issueOptions?: RejectionIssueOption[];
  /** Let the admin pick several issues (member applications). */
  multiSelect?: boolean;
  onCancel: () => void;
  onSubmit: (payload: RejectApplicationPayload) => void;
};

export function RejectApplicationModal({
  open,
  saving,
  error,
  includeIssueSelect = false,
  issueSelectAudience = "app",
  issueOptions,
  multiSelect = false,
  onCancel,
  onSubmit,
}: Props) {
  const [reason, setReason] = useState("");
  const [issue, setIssue] = useState("");
  const [issues, setIssues] = useState<string[]>([]);
  const [showIssuesRequired, setShowIssuesRequired] = useState(false);
  const [showNoteRequired, setShowNoteRequired] = useState(false);

  const options = issueOptions ?? [...APPLICATION_REJECTION_ISSUES];
  const multi = includeIssueSelect && multiSelect;
  const approveAsMember = !multi && issue === "approved_as_member";
  const notesRequired =
    !includeIssueSelect ||
    (multi
      ? issues.some(partnerRejectionNotesRequired)
      : partnerRejectionNotesRequired(issue));

  // Reopening always starts clean, so a cancelled draft is never kept or sent.
  useEffect(() => {
    if (open) {
      setReason("");
      setIssue("");
      setIssues([]);
      setShowIssuesRequired(false);
      setShowNoteRequired(false);
    }
  }, [open]);

  if (!open) return null;

  // Multi-select keeps the button enabled and validates on submit, so the admin
  // sees why it can't be submitted instead of a silently disabled button.
  const canSubmit =
    multi ||
    ((!includeIssueSelect || Boolean(issue)) &&
      (!notesRequired || Boolean(reason.trim())));
  const noteMissing = notesRequired && !reason.trim();

  const handleSubmit = () => {
    if (multi) {
      const issuesMissing = issues.length === 0;
      setShowIssuesRequired(issuesMissing);
      setShowNoteRequired(noteMissing);
      if (issuesMissing || noteMissing) return;
    }
    onSubmit({
      reason: reason.trim(),
      issue: includeIssueSelect && !multi ? issue : undefined,
      issues: multi ? issues : undefined,
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={() => {
        if (!saving) onCancel();
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: 10,
          padding: "1.5rem",
          width: "min(480px, 90vw)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ marginTop: 0 }}>
          {approveAsMember ? "Approve as a member" : "Reject application"}
        </h3>
        <p style={{ fontSize: "0.9rem", opacity: 0.75 }}>
          {includeIssueSelect
            ? issueSelectAudience === "website"
              ? approveAsMember
                ? "They will not receive the elevated role. They will get member access to the app, and we'll email them to explain."
                : "Select what needs to be fixed so we can tell the applicant in their email. They'll update and resubmit from the website."
              : multi
                ? "Select everything that needs to be fixed. The applicant is sent to each of those screens in the app, and every reason is listed in their email."
                : "Select what needs to be fixed so the applicant is sent to that screen in the app. Optional notes are included in their email."
            : "The applicant will receive an email letting them know their verification wasn't approved. This reason will be included in that email alongside our standard email template."}
        </p>
        {multi ? (
          <div className="admin-form" style={{ marginBottom: "0.75rem" }}>
            <span
              id="reject-issues-label"
              style={{ display: "block", fontSize: "0.85rem", marginBottom: 6 }}
            >
              What needs to be fixed? <span style={{ opacity: 0.7 }}>(select all that apply)</span>
            </span>
            <MultiSelect
              options={options}
              value={issues}
              onChange={(next) => {
                setShowIssuesRequired(false);
                setIssues(next);
              }}
              placeholder="Select rejection reasons"
              disabled={saving}
              invalid={showIssuesRequired}
              labelledBy="reject-issues-label"
              describedBy={showIssuesRequired ? "reject-issues-error" : undefined}
            />
            {showIssuesRequired ? (
              <p id="reject-issues-error" className="admin-error" role="alert" style={{ margin: "0.4rem 0 0" }}>
                {REJECTION_ISSUES_REQUIRED_MESSAGE}
              </p>
            ) : null}
          </div>
        ) : includeIssueSelect ? (
          <label
            className="admin-form"
            style={{ display: "block", marginBottom: "0.75rem" }}
          >
            <span style={{ display: "block", fontSize: "0.85rem", marginBottom: 6 }}>
              What&apos;s the issue?
            </span>
            <select
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              disabled={saving}
              style={{ width: "100%" }}
            >
              <option value="">Select an issue</option>
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <textarea
          value={reason}
          onChange={(e) => {
            setReason(e.target.value);
            if (e.target.value.trim()) setShowNoteRequired(false);
          }}
          aria-invalid={(multi && showNoteRequired && noteMissing) || undefined}
          aria-describedby={multi && showNoteRequired && noteMissing ? "reject-note-error" : undefined}
          rows={4}
          placeholder={
            notesRequired
              ? "Why is this application being rejected?"
              : "Optional note for the applicant"
          }
          disabled={saving}
          style={{
            width: "100%",
            padding: "0.5rem",
            fontFamily: "inherit",
            fontSize: "0.9rem",
            ...(multi && showNoteRequired && noteMissing ? { borderColor: "#c0392b" } : {}),
          }}
        />
        {multi && showNoteRequired && noteMissing ? (
          <p id="reject-note-error" className="admin-error" role="alert" style={{ margin: "0.4rem 0 0" }}>
            {REJECTION_NOTE_REQUIRED_MESSAGE}
          </p>
        ) : null}
        {error && <p className="admin-error">{error}</p>}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginTop: "1rem",
            justifyContent: "flex-end",
          }}
        >
          <button
            className="admin-btn"
            style={{ background: "#e8eef3", color: "#1a1a1a" }}
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            className={approveAsMember ? "admin-btn admin-btn-primary" : "admin-btn admin-btn-danger"}
            onClick={handleSubmit}
            disabled={saving || !canSubmit}
          >
            {saving
              ? approveAsMember
                ? "Saving…"
                : "Rejecting…"
              : approveAsMember
                ? "Approve as member & notify"
                : "Reject & notify applicant"}
          </button>
        </div>
      </div>
    </div>
  );
}
