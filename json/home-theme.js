const browserTheme = matchMedia("(prefers-color-scheme: dark)");
  let chosenTheme;
  try { chosenTheme = localStorage.getItem("homepage-theme"); } catch {}
  function applyPreferredTheme() {
    document.documentElement.dataset.theme =
      chosenTheme === "light" || chosenTheme === "dark"
        ? chosenTheme
        : browserTheme.matches ? "dark" : "light";
  }
  applyPreferredTheme();

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  function updateThemeLabel() {
    const label = document.documentElement.dataset.theme === "light" ? "切换到深色模式" : "切换到浅色模式";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }
  updateThemeLabel();
  browserTheme.addEventListener("change", () => {
    applyPreferredTheme();
    updateThemeLabel();
  });
  function toggleTheme() {
    const light = document.documentElement.dataset.theme !== "light";
    const theme = light ? "light" : "dark";
    chosenTheme = theme;
    applyPreferredTheme();
    updateThemeLabel();
    try { localStorage.setItem("homepage-theme", theme); } catch {}
  }
  themeToggle.addEventListener("click", () => {
    if (document.startViewTransition && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      document.startViewTransition(toggleTheme);
    } else {
      toggleTheme();
    }
  });
});
