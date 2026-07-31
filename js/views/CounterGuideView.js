// Counter Guide View Component - Mandated Counter Guide requirements in brawl.md

import { COUNTER_GUIDES } from '../data/counters.js';

export function renderCounterGuideView(targetId = null) {
  const guideList = COUNTER_GUIDES;
  const currentGuide = guideList.find(cg => cg.targetBrawler.toLowerCase() === targetId?.toLowerCase()) || guideList[0];

  return `
    <div class="animate-fade-in" style="max-width: 1100px; margin: 0 auto;">
      <div class="section-header">
        <div>
          <h1 class="section-title">🥊 Counter Matrix Guides</h1>
          <p class="section-subtitle">How to Outplay & Shut Down Threat Meta Brawlers</p>
        </div>

        <select id="counter-select-dropdown" class="btn btn-secondary">
          ${guideList.map(cg => `<option value="${cg.targetBrawler}" ${cg.targetBrawler.toLowerCase() === currentGuide.targetBrawler.toLowerCase() ? 'selected' : ''}>How to Counter ${cg.targetBrawler}</option>`).join('')}
        </select>
      </div>

      <div class="glass-panel" style="padding: var(--space-xl); border-color: var(--color-error);">
        <div style="margin-bottom: var(--space-lg);">
          <span class="badge badge-accent" style="background: rgba(239, 68, 68, 0.2); color: var(--color-error); border: 1px solid var(--color-error);">
            Anti-${currentGuide.targetBrawler} Tactics
          </span>
          <h2 style="font-size: 2.25rem; font-weight: 900; margin-top: 4px;">How to Counter ${currentGuide.targetBrawler}</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem; margin-top: 4px;">${currentGuide.overview}</p>
        </div>

        <!-- Best Counters -->
        <div style="margin-bottom: var(--space-xl);">
          <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--color-success); margin-bottom: var(--space-md);">🔥 Best Hard Counters</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-md);">
            ${currentGuide.bestCounters.map(bc => `
              <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-success);">
                <strong style="color: var(--color-accent); font-size: 1.05rem; display: block; margin-bottom: 4px;">⚔️ ${bc.name}</strong>
                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">${bc.reason}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Weak Counters -->
        <div style="margin-bottom: var(--space-xl);">
          <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--color-error); margin-bottom: var(--space-md);">⚠️ Matchups to Avoid (${currentGuide.targetBrawler} Wins)</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-md);">
            ${currentGuide.weakCounters.map(wc => `
              <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-error);">
                <strong style="color: var(--color-error); font-size: 1.05rem; display: block; margin-bottom: 4px;">🚫 ${wc.name}</strong>
                <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">${wc.reason}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Positioning Tips -->
        <div style="margin-bottom: var(--space-lg);">
          <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--color-accent); margin-bottom: 8px;">📍 Positioning & Spacing Tips</h3>
          <ul style="list-style: circle; padding-left: 20px; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
            ${currentGuide.positioningTips.map(pt => `<li style="margin-bottom: 4px;">${pt}</li>`).join('')}
          </ul>
        </div>

      </div>
    </div>
  `;
}

export function bindCounterGuideViewEvents(onSelectCounter) {
  const drop = document.getElementById('counter-select-dropdown');
  if (drop) {
    drop.addEventListener('change', (e) => {
      onSelectCounter(e.target.value);
    });
  }
}
