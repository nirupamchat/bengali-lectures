// ─── State ─────────────────────────────────────────────────────────────
let activeFilter = "all";
let searchQuery = "";

// ─── Category config ────────────────────────────────────────────────────
const CATEGORY_META = {
  scripture:   { label: "শাস্ত্র",    labelEn: "Scripture",   color: "var(--cat-scripture)" },
  biography:   { label: "জীবনী",     labelEn: "Biography",   color: "var(--cat-biography)" },
  upanishad:   { label: "উপনিষদ",    labelEn: "Upanishad",   color: "var(--cat-upanishad)" },
  devotion:    { label: "ভক্তি",     labelEn: "Devotion",    color: "var(--cat-devotion)" },
  philosophy:  { label: "দর্শন",     labelEn: "Philosophy",  color: "var(--cat-philosophy)" },
};

const STATUS_META = {
  complete: { label: "সম্পূর্ণ",  cls: "status-complete" },
  ongoing:  { label: "চলমান",    cls: "status-ongoing" },
};

function highlight(text, query) {
  if (!query || !text) return text || "";
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
}

function buildCard(series, query) {
  const cats = series.category.map(c => {
    const meta = CATEGORY_META[c];
    return `<span class="cat-pill" style="--cat-color:${meta?.color}">${meta?.label || c}</span>`;
  }).join("");

  const status = STATUS_META[series.status] || STATUS_META.complete;
  const featured = series.featured ? `<span class="featured-badge">বিশেষ</span>` : "";

  const sampleList = series.sampleEpisodes.map(ep =>
    `<li>${highlight(ep, query)}</li>`
  ).join("");

  const episodeLabel = series.episodes === 1 ? "পর্ব" : "পর্ব";
  const viewsBadge = series.views
    ? `<div class="card-meta-item">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        ${series.views} views
      </div>` : "";

  const titleHl = highlight(series.title, query);
  const titleRomanHl = highlight(series.titleRoman, query);
  const subtitleHl = highlight(series.subtitle, query);
  const descHl = highlight(series.descriptionEn, query);

  return `
    <article class="series-card" data-id="${series.id}" data-categories="${series.category.join(' ')}">
      <div class="card-top">
        <div class="card-header-row">
          <div class="card-cats">${cats}</div>
          <div class="card-badges">
            ${featured}
            <span class="status-badge ${status.cls}">${status.label}</span>
          </div>
        </div>
        <h2 class="card-title">${titleHl}</h2>
        <p class="card-title-roman">${titleRomanHl}</p>
        <p class="card-subtitle">${subtitleHl}</p>
      </div>

      <div class="card-meta-row">
        <div class="card-meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <strong>${series.episodes}</strong> ${episodeLabel}
        </div>
        <div class="card-meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          ${series.totalHours}
        </div>
        <div class="card-meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          ${series.years}
        </div>
        ${viewsBadge}
        <div class="card-meta-item channel-meta" style="flex-basis:100%">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
          <a href="${series.channelUrl}" target="_blank" rel="noopener" class="channel-link-inline">${series.channel}</a>
        </div>
      </div>

      <p class="card-description">${descHl}</p>

      <div class="card-episodes">
        <span class="episodes-label">নমুনা পর্ব / Sample Episodes</span>
        <ul class="episodes-list">${sampleList}</ul>
      </div>

      <div class="card-topics">
        ${series.topics.slice(0,6).map(t => `<span class="topic-tag">${t}</span>`).join("")}
      </div>

      <div class="card-actions">
        <a href="${series.playlistUrl}" target="_blank" rel="noopener" class="btn-watch">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          দেখুন / Watch
        </a>
        <a href="${series.channelUrl}" target="_blank" rel="noopener" class="btn-channel">Channel →</a>
      </div>
    </article>
  `;
}

// ─── Filter + search ────────────────────────────────────────────────────
function getFiltered() {
  const q = searchQuery.toLowerCase().trim();
  return SERIES_DATA.filter(s => {
    if (activeFilter !== "all" && !s.category.includes(activeFilter)) return false;
    if (q) {
      const blob = [
        s.title, s.titleRoman, s.subtitle, s.descriptionEn, s.description,
        ...s.topics, ...s.sampleEpisodes, s.channel, s.years
      ].join(" ").toLowerCase();
      return blob.includes(q);
    }
    return true;
  });
}

// ─── Render ─────────────────────────────────────────────────────────────
function render() {
  const grid = document.getElementById("series-grid");
  const noResults = document.getElementById("no-results");
  const meta = document.getElementById("results-meta");
  const total = SERIES_DATA.length;

  const filtered = getFiltered().sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return b.episodes - a.episodes;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.hidden = false;
    meta.textContent = "কোনো সিরিজ পাওয়া যায়নি";
  } else {
    noResults.hidden = true;
    grid.innerHTML = filtered.map(s => buildCard(s, searchQuery)).join("");
    if (filtered.length === total && !searchQuery && activeFilter === "all") {
      meta.textContent = `সব ${total}টি সিরিজ দেখানো হচ্ছে`;
    } else {
      meta.textContent = `${total}টির মধ্যে ${filtered.length}টি সিরিজ দেখানো হচ্ছে`;
    }
  }

  requestAnimationFrame(() => {
    document.querySelectorAll(".series-card").forEach((card, i) => {
      card.style.animationDelay = `${i * 45}ms`;
      card.classList.add("card-animate");
    });
  });
}

// ─── Init ───────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  render();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");
  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    clearBtn.hidden = !searchQuery;
    render();
  });
  clearBtn.addEventListener("click", () => {
    searchInput.value = ""; searchQuery = ""; clearBtn.hidden = true;
    searchInput.focus(); render();
  });
  document.getElementById("btn-reset")?.addEventListener("click", () => {
    searchInput.value = ""; searchQuery = ""; clearBtn.hidden = true;
    activeFilter = "all";
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('[data-filter="all"]').classList.add("active");
    render();
  });

  // Header scroll
  const header = document.getElementById("site-header");
  let lastY = 0;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("header--hidden", y > lastY && y > 80);
    header.classList.toggle("header--scrolled", y > 20);
    lastY = y;
  }, { passive: true });

  // Theme toggle
  (function() {
    const t = document.querySelector("[data-theme-toggle]");
    const r = document.documentElement;
    let d = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    r.setAttribute("data-theme", d);
    updateIcon(t, d);
    t?.addEventListener("click", () => {
      d = d === "dark" ? "light" : "dark";
      r.setAttribute("data-theme", d);
      updateIcon(t, d);
    });
  })();

  function updateIcon(btn, theme) {
    if (!btn) return;
    btn.innerHTML = theme === "dark"
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }
});
