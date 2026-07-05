(function () {
  const data = window.PHILOSOPHY_DATA;
  if (!data) return;

  const axisRoot = document.querySelector("[data-axis-root]");
  const topicRoot = document.querySelector("[data-topic-root]");
  const timelineRoot = document.querySelector("[data-timeline-root]");
  const countRoot = document.querySelector("[data-count]");
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const search = document.querySelector("[data-search]");
  let activeFilter = "all";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function list(items) {
    return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function sourceLinks(sources) {
    return sources
      .map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`)
      .join("");
  }

  function argumentSubject(entry) {
    if (entry.type === "person") return "他";
    if (entry.type === "school") return "这个学派";
    return "这个节点";
  }

  function argumentItems(entry) {
    const argument = entry.argument;
    const subject = argumentSubject(entry);
    return [
      {
        label: "核心概念",
        hint: "先抓住用来组织世界的关键词。",
        value: `${subject}主要围绕 ${argument.concept} 展开。读的时候先把这些词和日常含义区分开，否则后面的命题很容易读偏。`
      },
      {
        label: "基本命题",
        hint: "压缩成一句最值得争辩的主张。",
        value: argument.thesis
      },
      {
        label: "关键前提",
        hint: "看这个主张靠什么假设站住。",
        value: argument.premise
      },
      {
        label: "推出结论",
        hint: "如果接受前提，就会被推向这个判断。",
        value: argument.conclusion
      },
      {
        label: "可能反例",
        hint: "用一个压力点逼出理论边界。",
        value: argument.counter
      },
      {
        label: "必要条件",
        hint: "没有它，这个理论就难以成立。",
        value: argument.necessary
      },
      {
        label: "充分条件",
        hint: "满足到什么程度，理论才算比较完整。",
        value: argument.sufficient
      },
      {
        label: "归谬检验",
        hint: "把相反立场推到极端，看是否荒谬。",
        value: argument.reductio
      },
      {
        label: "类比理解",
        hint: "换到熟悉场景，降低理解成本。",
        value: argument.analogy
      },
      {
        label: "思想实验",
        hint: "构造一个场景，测试这个观点能解释什么。",
        value: argument.thought
      }
    ];
  }

  function argumentList(entry) {
    return `
      <section class="argument">
        <h4>论证评价</h4>
        <ul class="argument-list">
          ${argumentItems(entry)
            .map((item) => `
              <li>
                <span class="argument-label" tabindex="0" aria-label="${escapeHtml(item.label)}：${escapeHtml(item.hint)}">
                  ${escapeHtml(item.label)}
                  <span class="argument-hint" role="tooltip">${escapeHtml(item.hint)}</span>
                </span>
                <span class="argument-value">${escapeHtml(item.value)}</span>
              </li>
            `)
            .join("")}
        </ul>
      </section>
    `;
  }

  function renderAxes() {
    if (!axisRoot) return;
    axisRoot.innerHTML = data.axes
      .map((axis) => `
        <article class="map-card">
          <h3>${escapeHtml(axis.title)}</h3>
          <p>${escapeHtml(axis.body)}</p>
        </article>
      `)
      .join("");
  }

  function renderTopics() {
    if (!topicRoot) return;
    topicRoot.innerHTML = data.topicAxes
      .map((topic) => `
        <article class="question-card">
          <h3>${escapeHtml(topic.title)}</h3>
          <p><strong>核心问法：</strong>${escapeHtml(topic.question)}</p>
          <p><strong>代表节点：</strong>${escapeHtml(topic.figures)}</p>
        </article>
      `)
      .join("");
  }

  function renderTimeline() {
    if (!timelineRoot) return;
    timelineRoot.innerHTML = data.entries
      .map((entry) => `
        <article class="timeline-item" data-region="${escapeHtml(entry.region)}" data-entry-id="${escapeHtml(entry.id)}">
          <div class="time">${escapeHtml(entry.period)}</div>
          <div class="timeline-card">
            <div class="tags">
              <span class="tag ${escapeHtml(entry.region)}">${escapeHtml(entry.regionLabel)}</span>
              <span class="tag">${entry.type === "person" ? "人物" : entry.type === "school" ? "学派" : "事件"}</span>
            </div>
            <h3>${escapeHtml(entry.name)}：${escapeHtml(entry.oneLine)}</h3>
            <p class="bio"><strong>生平/定位：</strong>${escapeHtml(entry.bio)}</p>
            <div class="detail-grid">
              <section>
                <h4>代表作品</h4>
                ${list(entry.works)}
              </section>
              <section>
                <h4>核心观点</h4>
                ${list(entry.ideas)}
              </section>
              <section>
                <h4>回答的大问题</h4>
                ${list(entry.questions)}
              </section>
            </div>
            ${argumentList(entry)}
            <div class="source-links">${sourceLinks(entry.sources)}</div>
          </div>
        </article>
      `)
      .join("");
  }

  function cardText(card) {
    return card.textContent.replace(/\s+/g, " ").toLowerCase();
  }

  function applyFilters() {
    const keyword = search ? search.value.trim().toLowerCase() : "";
    const cards = Array.from(document.querySelectorAll(".timeline-item"));
    let visibleCount = 0;

    cards.forEach((card) => {
      const regionMatch = activeFilter === "all" || card.dataset.region === activeFilter;
      const searchMatch = !keyword || cardText(card).includes(keyword);
      const visible = regionMatch && searchMatch;
      card.classList.toggle("hidden", !visible);
      if (visible) visibleCount += 1;
    });

    if (countRoot) {
      countRoot.textContent = `${visibleCount} / ${cards.length} 个节点`;
    }
  }

  renderAxes();
  renderTopics();
  renderTimeline();
  applyFilters();

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener("input", applyFilters);
  }
})();
