/* ================================================
   VibeFrag — Shared Utilities
   ================================================ */

const VibeFrag = {

  /* Make data text safe to place inside HTML */
  esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  /* Allow only web links (http, https or site-relative) */
  safeUrl(value) {
    const url = String(value ?? '').trim();
    if (!url) return '';
    try {
      const { protocol } = new URL(url, window.location.href);
      return protocol === 'http:' || protocol === 'https:' ? this.esc(url) : '';
    } catch (e) {
      return '';
    }
  },

  /* Render a single fragrance card from a release object */
  renderCard(frag) {
    const catLabel = { M: 'Masculine', F: 'Feminine', U: 'Unisex' };
    const notes = frag.notes || {};
    const top    = this.esc((notes.top    || []).join(' · '));
    const middle = this.esc((notes.middle || notes.mid || []).join(' · '));
    const base   = this.esc((notes.base   || []).join(' · '));

    const notesHTML = `
      <div class="frag-card__notes">
        ${top    ? `<div class="frag-card__note-row"><span class="frag-card__note-label">Top</span><span class="frag-card__note-text">${top}</span></div>` : ''}
        ${middle ? `<div class="frag-card__note-row"><span class="frag-card__note-label">Mid</span><span class="frag-card__note-text">${middle}</span></div>` : ''}
        ${base   ? `<div class="frag-card__note-row"><span class="frag-card__note-label">Base</span><span class="frag-card__note-text">${base}</span></div>` : ''}
      </div>`;

    const released = frag.released ? `<span class="frag-card__date">${this.esc(this.formatDate(frag.released))}</span>` : '';
    const blogUrl   = this.safeUrl(frag.blog_url);
    const outsideUrl = this.safeUrl(frag.view_url) || this.safeUrl(frag.source_url);
    const link = blogUrl
      ? `<a href="${blogUrl}" class="frag-card__link">View ›</a>`
      : outsideUrl
        ? `<a href="${outsideUrl}" target="_blank" rel="noopener" class="frag-card__link">View ›</a>`
        : '';
    const category = this.esc(frag.category || 'U');

    return `
      <article class="frag-card" data-house="${this.esc((frag.house || '').toLowerCase())}" data-category="${category}" data-family="${this.esc((frag.family || '').toLowerCase())}">
        <div class="frag-card__header">
          <span class="frag-card__house">${this.esc(frag.house)}</span>
          <span class="frag-card__category frag-card__category--${category}">${catLabel[frag.category] || 'Unisex'}</span>
        </div>
        <h3 class="frag-card__name">${this.esc(frag.name)}</h3>
        ${frag.family ? `<div class="frag-card__family">${this.esc(frag.family)}</div>` : ''}
        ${notesHTML}
        <div class="frag-card__footer">
          ${released}
          ${link}
        </div>
      </article>`;
  },

  formatDate(str) {
    if (!str) return '';
    const [year, month] = str.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return year;
  },

  /* Fetch JSON data file */
  async fetchData(path) {
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      console.error('VibeFrag: failed to load', path, e);
      return null;
    }
  },

  /* Filter cards already in the DOM */
  filterCards(container, filterFn) {
    const cards = container.querySelectorAll('.frag-card');
    let visible = 0;
    cards.forEach(card => {
      const show = filterFn(card.dataset);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    return visible;
  },

  /* Highlight active nav link */
  setActiveNav() {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav__links a').forEach(a => {
      const href = a.getAttribute('href').replace(/\/$/, '') || '/';
      if (path === href || (href !== '/' && path.startsWith(href))) {
        a.classList.add('active');
      }
    });
  }
};

/* Run on every page */
document.addEventListener('DOMContentLoaded', () => VibeFrag.setActiveNav());
