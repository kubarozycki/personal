document.querySelectorAll("[data-timeline]").forEach((root) => {
  const filters = root.querySelector(".tl__filters");
  const chips = [...root.querySelectorAll(".tl__chip")];
  const items = [...root.querySelectorAll(".tl__item")];

  // Filters
  filters.hidden = false;
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      items.forEach((it) => {
        it.hidden = f !== "all" && it.dataset.type !== f;
      });
    })
  );

  // Reveal on scroll
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("tl--animate");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.2 }
  );
  items.forEach((it) => io.observe(it));
});
