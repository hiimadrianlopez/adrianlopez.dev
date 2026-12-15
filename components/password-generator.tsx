"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PasswordTexts } from "@/content/cv";

// Generador de contraseñas: todo ocurre en el navegador con crypto.getRandomValues
// (muestreo por rechazo, sin sesgo de módulo). No hay red ni almacenamiento.
const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/~|",
} as const;
type SetKey = keyof typeof SETS;
const AMBIGUOUS = /[0Oo1lI|]/g;
const MIN = 6;
const MAX = 64;

// Entero uniforme en [0, n)
function randomInt(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % n;
}

function generate(length: number, sets: string[]): string {
  const pool = sets.join("");
  // al menos un carácter de cada tipo elegido, el resto del total; después se baraja (Fisher-Yates)
  const chars = sets.map((s) => s[randomInt(s.length)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

export function PasswordGenerator({ t }: { t: PasswordTexts }) {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState<Record<SetKey, boolean>>({ upper: true, lower: true, digits: true, symbols: true });
  const [noAmbiguous, setNoAmbiguous] = useState(false);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<{ text: string; err: boolean }>({ text: "", err: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const sets = (Object.keys(SETS) as SetKey[])
    .filter((k) => opts[k])
    .map((k) => (noAmbiguous ? SETS[k].replace(AMBIGUOUS, "") : SETS[k]));
  const poolSize = new Set(sets.join("")).size;
  const bits = poolSize ? Math.round(length * Math.log2(poolSize)) : 0;
  const level = bits < 50 ? 0 : bits < 80 ? 1 : bits < 110 ? 2 : 3;
  const key = sets.join("|");

  const regenerate = useCallback(() => {
    setPassword(key ? generate(length, key.split("|")) : "");
    setStatus({ text: "", err: false });
  }, [length, key]);

  useEffect(regenerate, [regenerate]);

  async function copy() {
    if (!password) return;
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(password);
      setStatus({ text: t.copied, err: false });
    } catch {
      setStatus({ text: t.copyFail, err: true });
    }
    timer.current = setTimeout(() => setStatus({ text: "", err: false }), 2500);
  }

  const toggles: [SetKey, string][] = [
    ["upper", t.upper],
    ["lower", t.lower],
    ["digits", t.digits],
    ["symbols", t.symbols],
  ];
  const onlyOne = sets.length === 1;

  return (
    <div className="pwgen">
      <div className="pw-out">
        <output className="pw-value" aria-live="polite" aria-label={t.title}>
          {password || <span className="pw-empty">{t.none}</span>}
        </output>
        <button
          type="button"
          className="pw-icon"
          onClick={regenerate}
          disabled={!password}
          title={t.regenerate}
          aria-label={t.regenerate}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 11a8 8 0 1 0-2.3 5.7" />
            <path d="M20 4v7h-7" />
          </svg>
        </button>
        <button type="button" className="pw-icon" onClick={copy} disabled={!password} title={t.copy} aria-label={t.copy}>
          {status.text && !status.err ? (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          ) : (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <rect x="8.5" y="8.5" width="12" height="12" rx="2" />
              <path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
            </svg>
          )}
        </button>
      </div>

      <div className="pw-meter" data-level={password ? level : undefined}>
        <span className="pw-bars" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
        <span>
          {t.strength}: <strong>{password ? t.levels[level] : "-"}</strong>
          <span className="muted"> · {bits} {t.bits}</span>
        </span>
      </div>

      <div className="pw-length">
        <label htmlFor="pw-len">{t.length}</label>
        <input
          id="pw-len"
          type="range"
          min={MIN}
          max={MAX}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />
        <output htmlFor="pw-len" className="pw-num">{length}</output>
      </div>

      <fieldset className="pw-opts">
        {toggles.map(([k, label]) => (
          <label key={k}>
            <input
              type="checkbox"
              checked={opts[k]}
              disabled={opts[k] && onlyOne}
              onChange={(e) => setOpts((o) => ({ ...o, [k]: e.target.checked }))}
            />
            {label}
          </label>
        ))}
        <label>
          <input type="checkbox" checked={noAmbiguous} onChange={(e) => setNoAmbiguous(e.target.checked)} />
          {t.ambiguous}
        </label>
      </fieldset>

      <div className="pw-actions">
        <button type="button" className="btn" onClick={copy} disabled={!password}>
          {t.copy}
        </button>
        <button type="button" className="btn" onClick={regenerate} disabled={!password}>
          {t.regenerate}
        </button>
        <span className={status.err ? "pw-status err" : "pw-status"} role="status" aria-live="polite">
          {status.text}
        </span>
      </div>

      <p className="pw-note">{t.privacy}</p>
    </div>
  );
}
