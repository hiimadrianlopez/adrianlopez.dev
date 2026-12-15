"use client";

import { useEffect, useState } from "react";

// Botón "Salir" de la barra superior, solo si se inició sesión con el código (OTP).
// La cookie de sesión es HttpOnly; el servicio auth pone además "al_in=1" con la misma duración.
// Las páginas que no genera Next (cursos) usan public/js/session.js, que hace lo mismo.
export function LogoutButton({ lang }: { lang: "es" | "en" }) {
  const [logged, setLogged] = useState(false);
  useEffect(() => {
    setLogged(/(?:^|;\s*)al_in=1(?:;|$)/.test(document.cookie));
  }, []);
  if (!logged) return null;
  async function logout() {
    try {
      await fetch("/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
    } catch {}
    location.reload();
  }
  return (
    <button type="button" className="link" id="logout" onClick={logout}>
      {lang === "en" ? "Log out" : "Salir"}
    </button>
  );
}
