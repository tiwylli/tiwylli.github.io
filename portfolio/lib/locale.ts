export const storageKey = "portfolio-language";

// Runs before the static English markup can paint. Leave the page readable
// if scripts are disabled or the application fails to hydrate.
export const localeBootstrap = `(() => {
  const root = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  let french = false;
  try {
    french = localStorage.getItem("${storageKey}") === "fr";
  } catch {}
  if (!french && !motion) return;

  root.dataset.entrance = french ? "pending" : "ready";
  function finish(event) {
    if (event && event.animationName !== "page-entrance") return;
    delete root.dataset.entrance;
    document.removeEventListener("animationend", finish);
  }
  document.addEventListener("animationend", finish);
  window.addEventListener("load", () => setTimeout(finish, 5000), { once: true });
})();`;
