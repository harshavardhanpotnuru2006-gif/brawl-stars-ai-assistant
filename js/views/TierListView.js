// Tier List View Component

import { TIER_LIST } from '../data/tierlist.js';
import { getBrawlers } from '../data/brawlers.js';
import { renderBrawlerCard } from '../components/BrawlerCard.js';

export function renderTierListView() {
  return `
    <div class="animate-fade-in" style="max-width: 1100px; margin: 0 auto;">
      <div class="section-header">
        <div>
          <h1 class="section-title">🏆 Meta Tier List</h1>
          <p class="section-subtitle">${TIER_LIST.lastUpdated} • Pro Meta Breakdown</p>
        </div>
      </div>

      <div class="glass-panel" style="padding: var(--space-lg); margin-bottom: var(--space-xl);">
        <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary);">
          ${TIER_LIST.metaSummary}
        </p>
      </div>

      ${TIER_LIST.tiers.map(tier => `
        <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl); border-left: 6px solid ${tier.color};">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg);">
            <div style="display: flex; align-items: center; gap: var(--space-sm);">
              <span style="background: ${tier.color}; color: #0F172A; font-weight: 900; padding: 0.4rem 1rem; border-radius: var(--radius-md); font-size: 1.3rem;">
                ${tier.tier}
              </span>
              <div>
                <h2 style="font-size: 1.25rem; font-weight: 800;">${tier.label}</h2>
              </div>
            </div>
          </div>

          <div class="cards-grid">
            ${tier.brawlers.map(b => {
              const fullBrawler = getBrawlers().find(x => x.id === b.id);
              if (!fullBrawler) return '';
              return `
                <div>
                  ${renderBrawlerCard(fullBrawler)}
                  <div style="background: var(--color-surface); padding: 0.5rem 0.85rem; border-radius: var(--radius-sm); margin-top: 6px; font-size: 0.75rem; color: var(--text-secondary); border: 1px solid var(--color-border);">
                    💡 <strong>Meta Note:</strong> ${b.reason}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}

    </div>
  `;
}

export function bindTierListViewEvents(onOpenBrawler) {
  document.querySelectorAll('[data-open-brawler]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-brawler');
      onOpenBrawler(id);
    });
  });
}
