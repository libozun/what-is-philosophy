(function () {
  const problemData = window.PHILOSOPHY_PROBLEM_MAP;
  const philosophyData = window.PHILOSOPHY_DATA;
  if (!problemData || !philosophyData) return;

  const entryByName = new Map(philosophyData.entries.map((entry) => [entry.name, entry]));
  const entryById = new Map(philosophyData.entries.map((entry) => [entry.id, entry]));
  const lensRoot = document.querySelector("[data-problem-lenses]");
  const mapRoot = document.querySelector("[data-problem-root]");
  const countRoot = document.querySelector("[data-problem-count]");
  const search = document.querySelector("[data-problem-search]");
  const buttons = Array.from(document.querySelectorAll("[data-problem-filter]"));
  let activeFilter = "all";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function list(items, className) {
    return `<ul class="${className || ""}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function sourceLinks(problem) {
    const seen = new Set();
    return problem.entryIds
      .map((id) => entryById.get(id))
      .filter(Boolean)
      .flatMap((entry) => entry.sources || [])
      .filter((source) => {
        if (seen.has(source.url)) return false;
        seen.add(source.url);
        return true;
      })
      .slice(0, 6)
      .map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`)
      .join("");
  }

  function figureBadges(figures) {
    return figures
      .map((name) => {
        const entry = entryByName.get(name);
        const region = entry ? entry.region : "global";
        return `<span class="tag ${escapeHtml(region)}">${escapeHtml(name)}</span>`;
      })
      .join("");
  }

  function renderLenses() {
    if (!lensRoot) return;
    lensRoot.innerHTML = problemData.lenses
      .map((lens) => `
        <article class="map-card">
          <h3>${escapeHtml(lens.title)}</h3>
          <p>${escapeHtml(lens.body)}</p>
        </article>
      `)
      .join("");
  }

  function renderProblems() {
    if (!mapRoot) return;
    mapRoot.innerHTML = problemData.problems
      .map((problem) => `
        <article class="problem-card" data-category="${escapeHtml(problem.category)}" data-problem-id="${escapeHtml(problem.id)}">
          <div class="problem-header">
            <div>
              <span class="tag">${escapeHtml(problem.categoryLabel)}</span>
              <h3>${escapeHtml(problem.title)}</h3>
            </div>
            <p>${escapeHtml(problem.short)}</p>
          </div>
          <div class="problem-body">
            <section class="problem-section">
              <h4>核心问法</h4>
              <p>${escapeHtml(problem.question)}</p>
            </section>
            <section class="problem-section">
              <h4>为什么重要</h4>
              <p>${escapeHtml(problem.whyMatters)}</p>
            </section>
            <section class="problem-section">
              <h4>核心张力</h4>
              <p>${escapeHtml(problem.coreTension)}</p>
            </section>
            <section class="problem-section">
              <h4>关键词</h4>
              <div class="concept-row">${problem.keyConcepts.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
            </section>
          </div>
          <div class="lineage-list">
            ${problem.lineages
              .map((lineage) => `
                <section class="lineage-item">
                  <h4>${escapeHtml(lineage.position)}</h4>
                  <div class="tags">${figureBadges(lineage.figures)}</div>
                  <p>${escapeHtml(lineage.claim)}</p>
                </section>
              `)
              .join("")}
          </div>
          <div class="problem-grid">
            <section class="problem-section">
              <h4>关键反例</h4>
              <p>${escapeHtml(problem.counterPressure)}</p>
            </section>
            <section class="problem-section">
              <h4>检验方式</h4>
              <p>${escapeHtml(problem.test)}</p>
            </section>
            <section class="problem-section">
              <h4>现实用法</h4>
              <p>${escapeHtml(problem.realUse)}</p>
            </section>
            <section class="problem-section">
              <h4>阅读路径</h4>
              ${list(problem.readingPath, "compact-list")}
            </section>
          </div>
          <div class="source-links">${sourceLinks(problem)}</div>
        </article>
      `)
      .join("");
  }

  function cardText(card) {
    return card.textContent.replace(/\s+/g, " ").toLowerCase();
  }

  function applyFilters() {
    const keyword = search ? search.value.trim().toLowerCase() : "";
    const cards = Array.from(document.querySelectorAll(".problem-card"));
    let visibleCount = 0;

    cards.forEach((card) => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchMatch = !keyword || cardText(card).includes(keyword);
      const visible = categoryMatch && searchMatch;
      card.classList.toggle("hidden", !visible);
      if (visible) visibleCount += 1;
    });

    if (countRoot) {
      countRoot.textContent = `${visibleCount} / ${cards.length} 个问题`;
    }
  }

  renderLenses();
  renderProblems();
  applyFilters();

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.problemFilter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener("input", applyFilters);
  }
})();
