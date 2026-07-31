// Header & Navigation Component - Guidelines Section 13

export function renderNavbar(activeTab, onNavigate) {
  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "brawlers", label: "Brawlers", icon: "⚔️" },
    { id: "builds", label: "Builds", icon: "🛡️" },
    { id: "tierlist", label: "Tier List", icon: "🏆" },
    { id: "maps", label: "Maps", icon: "🗺️" },
    { id: "ai", label: "AI Coach", icon: "🤖" },
    { id: "news", label: "News", icon: "📰" }
  ];

  return `
    <header class="navbar">
      <div class="navbar-container">
        <div class="brand-logo" style="cursor: pointer;" id="nav-logo-btn">
          <div class="brand-logo-icon">⚔️</div>
          <div>
            <span>Brawl Stars <span style="color: var(--color-accent);">AI</span></span>
            <div style="font-size: 0.65rem; color: var(--color-primary); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; line-height: 1;">Assistant v1.0</div>
          </div>
        </div>

        <nav class="nav-links">
          ${navItems.map(item => `
            <div class="nav-item ${activeTab === item.id ? 'active' : ''}" data-nav="${item.id}">
              ${item.label}
            </div>
          `).join('')}
        </nav>

        <div style="display: flex; align-items: center; gap: var(--space-sm);">
          <button class="btn btn-accent" style="padding: 0.45rem 1rem; font-size: 0.85rem; border-radius: var(--radius-full);" id="nav-ai-quick-btn">
            🤖 Ask AI Coach
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Bottom Navigation (Guidelines Section 13) -->
    <nav class="mobile-bottom-nav">
      <div class="mobile-nav-item ${activeTab === 'home' ? 'active' : ''}" data-nav="home">
        <span style="font-size: 1.2rem;">🏠</span>
        <span>Home</span>
      </div>
      <div class="mobile-nav-item ${activeTab === 'brawlers' ? 'active' : ''}" data-nav="brawlers">
        <span style="font-size: 1.2rem;">⚔️</span>
        <span>Brawlers</span>
      </div>
      <div class="mobile-nav-item ${activeTab === 'ai' ? 'active' : ''}" data-nav="ai">
        <span style="font-size: 1.2rem;">🤖</span>
        <span>AI Coach</span>
      </div>
      <div class="mobile-nav-item ${activeTab === 'maps' ? 'active' : ''}" data-nav="maps">
        <span style="font-size: 1.2rem;">🗺️</span>
        <span>Maps</span>
      </div>
      <div class="mobile-nav-item ${activeTab === 'tierlist' ? 'active' : ''}" data-nav="tierlist">
        <span style="font-size: 1.2rem;">🏆</span>
        <span>Meta</span>
      </div>
    </nav>
  `;
}

export function bindNavbarEvents(onNavigate) {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-nav');
      onNavigate(target);
    });
  });

  const logoBtn = document.getElementById('nav-logo-btn');
  if (logoBtn) {
    logoBtn.addEventListener('click', () => onNavigate('home'));
  }

  const aiBtn = document.getElementById('nav-ai-quick-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => onNavigate('ai'));
  }
}
