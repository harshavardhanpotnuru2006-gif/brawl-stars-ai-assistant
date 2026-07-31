// Footer Component - Guidelines Section 29

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-container">
        <div>
          <div class="brand-logo" style="margin-bottom: var(--space-sm);">
            <div class="brand-logo-icon">⚔️</div>
            <span>Brawl Stars <span style="color: var(--color-accent);">AI</span></span>
          </div>
          <p style="color: var(--text-muted); font-size: 0.85rem; max-width: 280px;">
            The smartest Brawl Stars AI companion. Personalizing builds, meta tactics, and counter guides for every player.
          </p>
        </div>

        <div>
          <h4 class="footer-col-title">Navigation</h4>
          <ul class="footer-link-list">
            <li><a href="#" data-footer-nav="home">Home</a></li>
            <li><a href="#" data-footer-nav="brawlers">Brawler Wiki & Builds</a></li>
            <li><a href="#" data-footer-nav="tierlist">Meta Tier List</a></li>
            <li><a href="#" data-footer-nav="maps">Map Guides</a></li>
            <li><a href="#" data-footer-nav="ai">AI Recommendation Coach</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Community & Legal</h4>
          <ul class="footer-link-list">
            <li><a href="#" id="footer-about-btn">About Project</a></li>
            <li><a href="#" id="footer-privacy-btn">Privacy Policy</a></li>
            <li><a href="#" id="footer-terms-btn">Terms of Service</a></li>
            <li><a href="#" id="footer-changelog-btn">Changelog (v1.0)</a></li>
            <li><a href="#" id="footer-feedback-btn">💬 Submit Feedback</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Connect</h4>
          <div style="display: flex; gap: var(--space-sm);">
            <button class="btn btn-secondary btn-icon" title="Discord">💬</button>
            <button class="btn btn-secondary btn-icon" title="Twitter / X">🐦</button>
            <button class="btn btn-secondary btn-icon" title="YouTube">📺</button>
            <button class="btn btn-secondary btn-icon" title="Reddit">🤖</button>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div>© 2026 Brawl Stars AI Assistant • Version 1.0</div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">
          This content is not affiliated with, endorsed, sponsored, or specifically approved by Supercell.
        </div>
      </div>
    </footer>
  `;
}

export function bindFooterEvents(onNavigate, onOpenFeedback) {
  document.querySelectorAll('[data-footer-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-footer-nav');
      onNavigate(target);
    });
  });

  const fbBtn = document.getElementById('footer-feedback-btn');
  if (fbBtn) {
    fbBtn.addEventListener('click', (e) => {
      e.preventDefault();
      onOpenFeedback();
    });
  }
}
