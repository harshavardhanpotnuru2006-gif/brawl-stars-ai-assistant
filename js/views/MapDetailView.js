// Map Detail View Component - Mandated Map Page requirements in brawl.md

import { MAPS } from '../data/maps.js';

export function renderMapDetailView(mapId = null) {
  const mapList = MAPS;
  const currentMap = mapList.find(m => m.id === mapId) || mapList[0];

  return `
    <div class="animate-fade-in" style="max-width: 1100px; margin: 0 auto;">
      <div class="section-header">
        <div>
          <h1 class="section-title">🗺️ Map & Mode Strategy Guides</h1>
          <p class="section-subtitle">Recommended Brawlers, Matchup Warnings & Position Tips</p>
        </div>

        <select id="map-select-dropdown" class="btn btn-secondary">
          ${mapList.map(m => `<option value="${m.id}" ${m.id === currentMap.id ? 'selected' : ''}>${m.icon} ${m.name} (${m.gameMode})</option>`).join('')}
        </select>
      </div>

      <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl);">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg);">
          <div>
            <span class="badge badge-accent">${currentMap.icon} ${currentMap.gameMode}</span>
            <h2 style="font-size: 2.25rem; font-weight: 900; margin-top: 4px;">${currentMap.name}</h2>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">Environment: ${currentMap.environment}</p>
          </div>
        </div>

        <!-- Recommended Brawlers -->
        <div style="margin-bottom: var(--space-lg);">
          <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--color-success); margin-bottom: var(--space-sm);">✅ Top Recommended Brawlers</h3>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs);">
            ${currentMap.recommendedBrawlers.map(b => `<span class="badge badge-success" style="font-size: 0.85rem; padding: 0.4rem 0.85rem;">⚔️ ${b}</span>`).join('')}
          </div>
        </div>

        <!-- Difficult Matchups -->
        <div style="margin-bottom: var(--space-lg);">
          <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--color-warning); margin-bottom: var(--space-sm);">⚠️ Difficult Matchups to Watch Out For</h3>
          <ul style="list-style: square; padding-left: 20px; color: var(--text-secondary); font-size: 0.95rem;">
            ${currentMap.difficultMatchups.map(dm => `<li style="margin-bottom: 4px;">${dm}</li>`).join('')}
          </ul>
        </div>

        <!-- Strategy Tips -->
        <div>
          <h3 style="font-size: 1.1rem; font-weight: 800; color: var(--color-accent); margin-bottom: var(--space-sm);">💡 Map Positioning Strategy Tips</h3>
          <ul style="list-style: circle; padding-left: 20px; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
            ${currentMap.strategyTips.map(st => `<li style="margin-bottom: 6px;">${st}</li>`).join('')}
          </ul>
        </div>

      </div>
    </div>
  `;
}

export function bindMapDetailViewEvents(onSelectMap) {
  const drop = document.getElementById('map-select-dropdown');
  if (drop) {
    drop.addEventListener('change', (e) => {
      onSelectMap(e.target.value);
    });
  }
}
