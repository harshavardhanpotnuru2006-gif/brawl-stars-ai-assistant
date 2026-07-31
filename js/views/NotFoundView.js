// 404 Error View Component - Mandated in guidelines.md Section 30

export function renderNotFoundView() {
  return `
    <div class="animate-fade-in" style="max-width: 600px; margin: var(--space-2xl) auto; text-align: center;">
      <div class="glass-panel" style="padding: var(--space-2xl) var(--space-xl); border-color: var(--color-primary);">
        <div style="font-size: 5rem; margin-bottom: var(--space-md); filter: drop-shadow(0 0 20px var(--color-primary-glow));">
          🤖💥
        </div>

        <h1 style="font-size: 2.5rem; font-weight: 900; color: var(--color-accent); margin-bottom: var(--space-xs);">Oops!</h1>
        <p style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-md);">
          We couldn't find that page.
        </p>

        <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: var(--space-xl); line-height: 1.6;">
          Looks like Spike blew up this page or the URL does not exist. Use the buttons below to return home or search for a brawler guide.
        </p>

        <div style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" id="notfound-home-btn">
            🏠 Return Home
          </button>
          <button class="btn btn-accent" id="notfound-search-btn">
            🔍 Search Brawlers
          </button>
        </div>
      </div>
    </div>
  `;
}

export function bindNotFoundViewEvents(onNavigate) {
  const homeBtn = document.getElementById('notfound-home-btn');
  if (homeBtn) {
    homeBtn.addEventListener('click', () => onNavigate('home'));
  }

  const searchBtn = document.getElementById('notfound-search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => onNavigate('brawlers'));
  }
}
