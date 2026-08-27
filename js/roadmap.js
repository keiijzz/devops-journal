(function () {
  const STORAGE_KEY = "devops-journal:roadmap-progress";

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(p) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  }

  function render() {
    const trace = document.getElementById("trace");
    const progress = loadProgress();
    trace.innerHTML = "";

    ROADMAP_HOPS.forEach((hop, i) => {
      const savedItems = progress[hop.id] || [];
      const hopEl = document.createElement("div");
      hopEl.className = "hop";
      hopEl.dataset.status = hop.status;

      const itemsHtml = hop.items.map((item, idx) => {
        const checked = savedItems.includes(idx);
        return `<li>
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
            <span class="hop-check ${checked ? "checked" : ""}" data-hop="${hop.id}" data-idx="${idx}"></span>
            ${item}
          </label>
        </li>`;
      }).join("");

      const doneCount = savedItems.length;
      const totalCount = hop.items.length;
      const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : (hop.status === "done" ? 100 : 0);

      hopEl.innerHTML = `
        <div class="hop-card">
          <div class="hop-row">
            <span class="hop-num mono">hop ${String(i + 1).padStart(2, "0")}</span>
            <span class="hop-title">${hop.title}</span>
            <span class="hop-status">${hop.status}</span>
          </div>
          ${totalCount ? `<div class="progress-bar"><span style="width:${pct}%"></span></div>` : ""}
          <div class="hop-detail">
            <p>${hop.note}</p>
            ${itemsHtml ? `<ul style="list-style:none;padding-left:0;">${itemsHtml}</ul>` : ""}
          </div>
        </div>
      `;

      const card = hopEl.querySelector(".hop-card");
      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("hop-check")) return;
        card.classList.toggle("open");
      });

      trace.appendChild(hopEl);
    });

    // checkbox handlers
    trace.querySelectorAll(".hop-check").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const hopId = el.dataset.hop;
        const idx = parseInt(el.dataset.idx, 10);
        const p = loadProgress();
        p[hopId] = p[hopId] || [];
        const pos = p[hopId].indexOf(idx);
        if (pos >= 0) p[hopId].splice(pos, 1);
        else p[hopId].push(idx);
        saveProgress(p);
        render();
      });
    });
  }

  render();
})();
