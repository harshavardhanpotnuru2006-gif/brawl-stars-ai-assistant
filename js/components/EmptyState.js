// Empty State Component - Guidelines Section 32

export function renderEmptyState(searchQuery = "", onResetSearch) {
  return `
    <div class="glass-panel" style="text-align: center; padding: var(--space-2xl) var(--space-lg); max-width: 600px; margin: var(--space-xl) auto;" role="alert">
      <div style="font-size: 3.5rem; margin-bottom: var(--space-md);">🌵</div>
      <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-xs);">No results found.</h3>
      <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: var(--space-lg);">
        ${searchQuery ? `We couldn't find any exact matches for "<strong>${searchQuery}</strong>".` : ""} Try another spelling or search for a different brawler.
      </p>

      <div style="display: flex; gap: var(--space-md); justify-content: center;">
        <button class="btn btn-primary" id="empty-state-reset-btn">
          View All Brawlers
        </button>
        <button class="btn btn-accent" id="empty-state-ai-btn">
          🤖 Ask AI Coach
        </button>
      </div>
    </div>
  `;
}
