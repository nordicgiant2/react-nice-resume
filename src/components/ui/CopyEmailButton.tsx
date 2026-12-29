import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className = "" }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2200);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-2 px-3.5 py-2 font-mono text-xs text-ink-primary transition-colors hover:border-accent hover:text-accent ${className}`}
        aria-label={status === "copied" ? "Email copied to clipboard" : `Copy ${email} to clipboard`}
      >
        {status === "copied" ? (
          <>
            <Check className="h-3.5 w-3.5 text-signal-ok" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{status === "error" ? "Copy failed" : "Copy email"}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? `${email} copied to clipboard.`
          : status === "error"
            ? "Unable to copy email automatically. Please use the email link."
            : ""}
      </span>
    </div>
  );
}
