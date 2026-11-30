document.addEventListener("DOMContentLoaded", () => {
  const b = document.getElementById("menu-toggle"),
    n = document.getElementById("nav");
  if (b && n)
    b.addEventListener("click", () => {
      const o = n.classList.toggle("open");
      b.setAttribute("aria-expanded", String(o));
    });
});
