"use client";

import { useLanguage } from "@/components/Preferences";
import { useState } from "react";
import { Link2 } from "lucide-react";

export function CopyLink({ path }: { path: string }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState("");
  async function copy() {
    const url = new URL(path, location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Copied");
      setTimeout(() => setStatus(""), 2200);
    } catch {
      setStatus(url);
    }
  }
  return (
    <div className="min-w-0 text-sm">
      <button
        type="button"
        onClick={copy}
        aria-live="polite"
        className="flex min-h-11 items-center gap-1.5 text-accent hover:underline"
      >
        <Link2 size={16} aria-hidden="true" />
        {t(status === "Copied" ? "Copied" : "Copy link")}
      </button>
      {status.startsWith("http") && (
        <input
          aria-label={t("Copy this link manually")}
          className="w-full bg-raised p-2"
          value={status}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
