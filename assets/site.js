// Topic chips and search on a section page. Without this script every post is simply shown.
document.querySelectorAll("[data-filter]").forEach(tools => {
  const input = tools.querySelector("input");
  const chips = [...tools.querySelectorAll(".chip")];
  const def = tools.querySelector(".topic-def");
  const cards = [...document.querySelectorAll(".grid .card")];
  const empty = document.querySelector(".empty");
  let topic = "";
  function apply() {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(c => {
      const ok = (!topic || c.dataset.topic === topic) && (!q || c.dataset.search.includes(q));
      c.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }
  chips.forEach(chip => chip.addEventListener("click", () => {
    topic = chip.dataset.topic;
    chips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    def.textContent = chip.dataset.def || "";
    apply();
  }));
  input.addEventListener("input", apply);
});
