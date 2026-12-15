// Botón "Salir" en la barra superior de las páginas estáticas (cursos), solo si se inició sesión con el código (OTP).
// La cookie de sesión es HttpOnly; el servicio auth pone además "al_in=1" con la misma duración
// para que las páginas sepan que hay sesión. En las páginas de Next lo hace components/logout-button.tsx
// (React descartaría un nodo agregado desde fuera al hidratar) y /projects/ trae su propio botón.
(function () {
  if (!/(?:^|;\s*)al_in=1(?:;|$)/.test(document.cookie)) return;
  function add() {
    var nav = document.querySelector(".topbar nav");
    if (!nav || document.getElementById("logout")) return;
    var en = (document.documentElement.lang || "es").slice(0, 2) === "en";
    var b = document.createElement("button");
    b.type = "button";
    b.className = "link";
    b.id = "logout";
    b.textContent = en ? "Log out" : "Salir";
    b.addEventListener("click", function () {
      fetch("/auth/logout", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: "{}" })
        .catch(function () {})
        .then(function () { location.reload(); });
    });
    nav.insertBefore(b, nav.querySelector(".lang"));   // antes del ES/EN; al final si no hay
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
  else add();
})();
