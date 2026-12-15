// Servicio de acceso a /projects/ con código de un solo uso (OTP) enviado por Telegram.
// Sin dependencias: solo Node.js. Sin base de datos: las sesiones son cookies firmadas (HMAC).
//
// Variables de entorno:
//   TELEGRAM_BOT_TOKEN  token del bot (secreto)
//   TELEGRAM_CHAT_ID    tu ID de Telegram: el código solo se envía ahí
//   SESSION_SECRET      32+ bytes aleatorios para firmar la cookie (secreto)
//   ALLOWED_ORIGINS     orígenes permitidos para POST, separados por coma
//   SESSION_HOURS       duración de la sesión (default 24)
//   COOKIE_SECURE       "false" solo para pruebas locales por http
import http from "node:http";
import crypto from "node:crypto";

const env = (k, d) => process.env[k] ?? d;
const TOKEN = env("TELEGRAM_BOT_TOKEN");
const CHAT_ID = env("TELEGRAM_CHAT_ID");
const SECRET = env("SESSION_SECRET");
const ORIGINS = env("ALLOWED_ORIGINS", "https://adrianlopez.dev").split(",").map((s) => s.trim());
const SESSION_S = Number(env("SESSION_HOURS", "24")) * 3600;
const SECURE = env("COOKIE_SECURE", "true") !== "false";
const PORT = Number(env("PORT", "9000"));
const COOKIE = "al_session";
const HINT = "al_in";

for (const [k, v] of Object.entries({ TELEGRAM_BOT_TOKEN: TOKEN, TELEGRAM_CHAT_ID: CHAT_ID, SESSION_SECRET: SECRET })) {
  if (!v) { console.error(`falta ${k}`); process.exit(1); }
}
if (SECRET.length < 32) { console.error("SESSION_SECRET debe tener al menos 32 caracteres"); process.exit(1); }

const CODE_TTL_MS = 5 * 60 * 1000;   // el código vence en 5 minutos
const MAX_ATTEMPTS = 5;              // intentos por código
const SEND_GAP_MS = 60 * 1000;       // un código nuevo por minuto
const SENDS_PER_HOUR = 10;

let pending = null;                  // { hash, salt, exp, attempts }
let sends = [];                      // marcas de tiempo de envíos (última hora)

const b64u = (buf) => Buffer.from(buf).toString("base64url");
const hmac = (data) => crypto.createHmac("sha256", SECRET).update(data).digest();
const safeEq = (a, b) => a.length === b.length && crypto.timingSafeEqual(a, b);

function sign(payload) {
  const body = b64u(JSON.stringify(payload));
  return `${body}.${b64u(hmac(body))}`;
}
function verifyCookie(value) {
  if (!value || !value.includes(".")) return null;
  const [body, sig] = value.split(".");
  if (!safeEq(Buffer.from(sig, "base64url"), hmac(body))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    return p.exp > Date.now() / 1000 ? p : null;
  } catch { return null; }
}
function getCookie(req, name) {
  const m = (req.headers.cookie || "").split(/;\s*/).find((c) => c.startsWith(name + "="));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : null;
}
function cookieHeader(value, maxAge) {
  return `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Strict${SECURE ? "; Secure" : ""}`;
}
// Aviso para el navegador: la sesión es HttpOnly, así que las páginas no pueden verla. Esta cookie,
// sin valor secreto y con la misma duración, solo dice "hay sesión" para mostrar el botón Salir
// (public/js/session.js). No da acceso a nada: /projects/ sigue validando al_session.
function hintHeader(maxAge) {
  return `${HINT}=${maxAge > 0 ? "1" : ""}; Path=/; Max-Age=${maxAge}; SameSite=Strict${SECURE ? "; Secure" : ""}`;
}
const codeHash = (code, salt) => crypto.createHash("sha256").update(salt + ":" + code).digest();

function send(res, status, obj, headers = {}) {
  const body = obj ? JSON.stringify(obj) : "";
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers });
  res.end(body);
}
function readJson(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (c) => { data += c; if (data.length > 1024) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch { resolve({}); } });
  });
}
function originOk(req) {
  const o = req.headers.origin;
  return !o || ORIGINS.includes(o);   // los navegadores siempre mandan Origin en POST con fetch
}
const clientIp = (req) => req.headers["x-real-ip"] || req.socket.remoteAddress || "?";

async function telegram(text) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`telegram ${r.status}`);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const now = Date.now();

  // nginx (auth_request) pregunta si la cookie es válida
  if (url.pathname === "/auth/check") {
    return verifyCookie(getCookie(req, COOKIE)) ? send(res, 204) : send(res, 401);
  }
  if (url.pathname === "/healthz") return send(res, 200, { ok: true });
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!originOk(req)) return send(res, 403, { error: "origin" });

  if (url.pathname === "/auth/send") {
    sends = sends.filter((t) => now - t < 3600 * 1000);
    const last = sends[sends.length - 1] || 0;
    if (now - last < SEND_GAP_MS) return send(res, 429, { error: "wait", retryIn: Math.ceil((SEND_GAP_MS - (now - last)) / 1000) });
    if (sends.length >= SENDS_PER_HOUR) return send(res, 429, { error: "hour" });
    const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
    const salt = b64u(crypto.randomBytes(16));
    pending = { hash: codeHash(code, salt), salt, exp: now + CODE_TTL_MS, attempts: 0 };
    sends.push(now);
    const when = new Date(now).toLocaleString("es-MX", { timeZone: "America/Mexico_City" });
    try {
      await telegram(`Código de acceso a adrianlopez.dev/projects:\n\n<code>${code}</code>\n\nVence en 5 minutos.\nSolicitado: ${when} · IP ${clientIp(req)}`);
    } catch (e) {
      pending = null;
      console.error("envío fallido:", e.message);
      return send(res, 502, { error: "telegram" });
    }
    console.log(`código enviado (ip ${clientIp(req)})`);
    return send(res, 204);
  }

  if (url.pathname === "/auth/verify") {
    const { code } = await readJson(req);
    if (!pending || now > pending.exp) { pending = null; return send(res, 401, { error: "expired" }); }
    if (typeof code !== "string" || !/^\d{6}$/.test(code)) return send(res, 400, { error: "format" });
    pending.attempts++;
    if (!safeEq(codeHash(code, pending.salt), pending.hash)) {
      const left = MAX_ATTEMPTS - pending.attempts;
      if (left <= 0) pending = null;
      console.log(`código incorrecto (ip ${clientIp(req)}), quedan ${Math.max(left, 0)}`);
      return send(res, 401, { error: left > 0 ? "wrong" : "locked", left: Math.max(left, 0) });
    }
    pending = null;   // un solo uso
    const value = sign({ sub: "owner", iat: Math.floor(now / 1000), exp: Math.floor(now / 1000) + SESSION_S });
    console.log(`acceso concedido (ip ${clientIp(req)})`);
    return send(res, 204, null, { "Set-Cookie": [cookieHeader(value, SESSION_S), hintHeader(SESSION_S)] });
  }

  if (url.pathname === "/auth/logout") {
    return send(res, 204, null, { "Set-Cookie": [cookieHeader("", 0), hintHeader(0)] });
  }
  return send(res, 404, { error: "not found" });
});

server.listen(PORT, () => console.log(`auth escuchando en :${PORT}`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
