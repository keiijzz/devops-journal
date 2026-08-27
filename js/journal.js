(function () {
  let entries = [];
  let activeTag = null;
  let searchTerm = "";

  // path contoh: "linux/2026-08-15.md"
  // -> topic  = "linux"
  // -> date   = "2026-08-15"
  function parseEntry(raw, path) {
    const parts = path.split("/");
    const filename = parts[parts.length - 1];
    const topic = parts.length > 1 ? parts[0] : null;
    const dateFromFilename = filename.replace(/\.md$/, "");

    const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);

    if (!match) {
      return { date: dateFromFilename, topic, title: filename, tags: [], bodyHtml: marked.parse(raw) };
    }

    const frontmatter = match[1];
    const body = match[2].trim();

    const titleMatch = frontmatter.match(/^title:\s*(.+)$/m);
    const tagsMatch = frontmatter.match(/^tags:\s*(.+)$/m);

    // tags = topic folder + tags dari frontmatter, digabung & di-dedupe
    const fmTags = tagsMatch ? tagsMatch[1].split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
    const tags = [...new Set([...(topic ? [topic] : []), ...fmTags])];

    return {
      date: dateFromFilename,
      topic,
      title: titleMatch ? titleMatch[1].trim() : filename,
      tags,
      bodyHtml: marked.parse(body)
    };
  }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  }

  function allTags() {
    const set = new Set();
    entries.forEach((e) => e.tags.forEach((t) => set.add(t)));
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

  function renderEntries() {
    const list = document.getElementById("logList");
    const filtered = entries.filter((e) => {
      const matchesTag = !activeTag || e.tags.includes(activeTag);
      const hay = (e.title + " " + e.bodyHtml).toLowerCase();
      const matchesSearch = !searchTerm || hay.includes(searchTerm.toLowerCase());
      return matchesTag && matchesSearch;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="log-empty">-- no matching log entries --</div>`;
      return;
    }

    list.innerHTML = filtered.map((e) => `
      <div class="log-entry">
        <div class="log-entry-head">
          <span class="log-date">${formatDate(e.date)}</span>
          <span class="log-title">${e.title}</span>
          <span class="log-tags">${e.tags.map((t) => `<span>${t}</span>`).join("")}</span>
        </div>
        <div class="log-body markdown-body">${e.bodyHtml}</div>
      </div>
    `).join("");

    list.querySelectorAll(".log-entry").forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("open"));
    });
  }

  async function loadEntries() {
    const list = document.getElementById("logList");
    list.innerHTML = `<div class="log-empty">-- loading entries --</div>`;

    try {
      const manifestRes = await fetch("journal/index.json");
      const paths = await manifestRes.json();

      const loaded = await Promise.all(
        paths.map(async (path) => {
          const res = await fetch(`journal/${path}`);
          const raw = await res.text();
          return parseEntry(raw, path);
        })
      );

      // newest first, based on filename date
      entries = loaded.sort((a, b) => (a.date < b.date ? 1 : -1));

      document.getElementById("entryCount").textContent = entries.length;
      renderChips();
      renderEntries();
    } catch (err) {
      list.innerHTML = `<div class="log-empty">-- gagal load entries. Kalau lo buka file ini langsung dari file:// (double click), browser blokir fetch lokal. Jalanin lewat "python3 -m http.server" atau buka versi yang udah live di GitHub Pages. --</div>`;
      console.error(err);
    }
  }

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderEntries();
  });

  loadEntries();
})();
