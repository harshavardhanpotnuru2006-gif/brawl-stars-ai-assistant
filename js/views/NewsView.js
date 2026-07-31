// News & Balance Changes View Component

import { NEWS_ARTICLES } from '../data/news.js';

export function renderNewsView() {
  return `
    <div class="animate-fade-in" style="max-width: 950px; margin: 0 auto;">
      <div class="section-header">
        <div>
          <h1 class="section-title">📰 News & Balance Patch Notes</h1>
          <p class="section-subtitle">Stay up to date with the latest meta shifts</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-xl);">
        ${NEWS_ARTICLES.map(article => `
          <div class="glass-panel" style="padding: var(--space-xl);">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-xs);">
              <span class="badge badge-accent">${article.category}</span>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${article.date}</span>
            </div>

            <h2 style="font-size: 1.65rem; font-weight: 800; margin-bottom: var(--space-sm);">${article.title}</h2>
            <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6; margin-bottom: var(--space-lg);">${article.summary}</p>

            ${article.changes.length > 0 ? `
              <div style="background: var(--color-surface); padding: var(--space-lg); border-radius: var(--radius-lg); border: 1px solid var(--color-border);">
                <h3 style="font-size: 1rem; font-weight: 700; color: var(--color-accent); margin-bottom: var(--space-md);">📜 Key Balance Adjustments:</h3>
                <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
                  ${article.changes.map(ch => `
                    <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem; border-bottom: 1px dashed var(--color-border-light); padding-bottom: 6px;">
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="badge ${ch.type === 'Buff' ? 'badge-success' : 'badge-primary'}">${ch.type}</span>
                        <strong style="color: var(--text-primary);">${ch.brawler}</strong>
                      </div>
                      <span style="color: var(--text-secondary);">${ch.detail}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
