(function () {
  let activeTag = null;
  let searchTerm = "";

  function allTags() {
    const set = new Set();
    JOURNAL_ENTRIES.forEach((e) => e.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  }

  function renderChips() {
    const wrap = document.getElementById("tagChips");
    wrap.innerHTML = "";
    allTags().forEach((tag) => {
      const chip = document.createElement("span");
      chip.className = "tag-chip" + (activeTag === tag ? " active" : "");
      chip.textContent = tag;
      chip.addEventListener("click", () => {
        activeTag = activeTag === tag ? null : tag;
        renderChips();
        renderEntries();
      });
      wrap.appendChild(chip);
    });
  }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  }

  function renderEntries() {
    const list = document.getElementById("logList");
    const filtered = JOURNAL_ENTRIES.filter((e) => {
      const matchesTag = !activeTag || e.tags.includes(activeTag);
      const hay = (e.title + " " + e.body).toLowerCase();
      const matchesSearch = !searchTerm || hay.includes(searchTerm.toLowerCase());
      return matchesTag && matchesSearch;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="log-empty">-- no matching log entries --</div>`;
      return;
    }

    list.innerHTML = filtered.map((e, i) => `
      <div class="log-entry" data-i="${i}">
        <div class="log-entry-head">
          <span class="log-date">${formatDate(e.date)}</span>
          <span class="log-title">${e.title}</span>
          <span class="log-tags">${e.tags.map((t) => `<span>${t}</span>`).join("")}</span>
        </div>
        <div class="log-body">${e.body.replace(/</g, "&lt;")}</div>
      </div>
    `).join("");

    list.querySelectorAll(".log-entry").forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("open"));
    });
  }

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderEntries();
  });

  document.getElementById("entryCount").textContent = JOURNAL_ENTRIES.length;

  renderChips();
  renderEntries();
})();
