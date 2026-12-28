document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".foot")) return;

  const f = document.createElement("footer");
  f.className = "foot";
  f.textContent = "Hazırlayan: Araz Babayev (Avtovağzal st.)";

  Object.assign(f.style, {
    maxWidth: "700px",
    width: "100%",
    margin: "16px auto 0",
    padding: "0 16px calc(24px + env(safe-area-inset-bottom, 0px))",
    color: "var(--soft, #94a3b8)",
    fontSize: "0.84em",
    boxSizing: "border-box"
  });

  document.body.appendChild(f);
});
