"use client";

import { useRef, useState, type FormEvent } from "react";
import type { cv } from "@/content/cv";

type Texts = (typeof cv)["es"]["access"];
type MsgKey = keyof Texts["msgs"];

// Pide el código a /auth/send (llega por Telegram) y lo valida en /auth/verify.
// El servicio auth pone la cookie de sesión; después se entra a /projects/ (o /projects/en/ desde /en/acceso/).
export function LoginForm({ t }: { t: Texts }) {
  const [msg, setMsg] = useState<{ text: string; err: boolean }>({ text: "", err: false });
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const codeRef = useRef<HTMLInputElement>(null);

  const show = (key: MsgKey, vars: Record<string, string | number> = {}, err = false) => {
    let text = t.msgs[key];
    for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
    setMsg({ text, err });
  };

  const post = (path: string, body: object = {}) =>
    fetch(path, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  async function sendCode(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      const r = await post("/auth/send");
      if (r.status === 204) {
        setCode("");
        codeRef.current?.focus();
        show("sent");
      } else if (r.status === 429) {
        const j = await r.json().catch(() => ({}));
        if (j.error === "hour") show("hour", {}, true);
        else show("wait", { s: j.retryIn || 60 }, true);
      } else if (r.status === 403) show("origin", {}, true);
      else show("tg", {}, true);
    } catch {
      show("net", {}, true);
    }
    setTimeout(() => setSending(false), 3000);
  }

  async function verify(e: FormEvent) {
    e.preventDefault();
    setVerifying(true);
    try {
      const r = await post("/auth/verify", { code });
      if (r.status === 204) {
        show("ok");
        location.replace(document.documentElement.lang === "en" ? "/projects/en/" : "/projects/");
        return;
      }
      const j = await r.json().catch(() => ({}));
      if (r.status === 403) show("origin", {}, true);
      else if (j.error === "wrong") show("wrong", { n: j.left }, true);
      else if (j.error === "locked") show("locked", {}, true);
      else if (j.error === "expired") show("expired", {}, true);
      else show("net", {}, true);
    } catch {
      show("net", {}, true);
    }
    setVerifying(false);
  }

  return (
    <>
      <form onSubmit={sendCode}>
        <button type="submit" className="btn" disabled={sending}>
          {t.send}
        </button>
        <span className="hint">{t.hint}</span>
      </form>
      <form onSubmit={verify} autoComplete="off">
        <input
          ref={codeRef}
          className="field code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          aria-label={t.codeLabel}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        />
        <button type="submit" className="btn" disabled={verifying}>
          {t.verify}
        </button>
      </form>
      <p className={msg.err ? "msg err" : "msg"} role="status" aria-live="polite">
        {msg.text}
      </p>
    </>
  );
}
