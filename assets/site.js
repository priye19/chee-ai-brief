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

// Search on the home page: opens every topic box that has a matching post and hides the rest.
document.querySelectorAll("[data-topic-search]").forEach(sec => {
  const input = sec.querySelector(".topic-search");
  const boxes = [...sec.querySelectorAll(".topic-box")];
  const empty = sec.querySelector(".empty");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let any = 0;
    boxes.forEach(box => {
      let shown = 0;
      box.querySelectorAll("li").forEach(li => {
        const ok = !q || li.dataset.search.includes(q);
        li.hidden = !ok;
        if (ok) shown++;
      });
      box.hidden = q && !shown;
      box.open = Boolean(q && shown);
      if (shown) any++;
    });
    empty.hidden = any > 0;
  });
});
