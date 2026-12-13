"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied to clipboard.");
    } catch {
      setMessage("Copy is unavailable. Use the email link instead.");
    }
  };

  return <div className="copy-email-control"><button type="button" className="button button-secondary" onClick={copyEmail}>{message.startsWith("Email copied") ? <Check size={17} /> : <Copy size={17} />} Copy email</button><span aria-live="polite">{message}</span></div>;
}
