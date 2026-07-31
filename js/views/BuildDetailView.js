// Build Detail View Component - Mandated Build Page requirements in brawl.md

import { BUILDS } from '../data/builds.js';
import { getBrawlerById } from '../data/brawlers.js';

export function renderBuildDetailView(buildId) {
  const build = BUILDS.find(b => b.id === buildId) || BUILDS[0];
  const brawler = getBrawlerById(build.brawlerId);

  return `
    <div class="animate-fade-in" style="max-width: 900px; margin: 0 auto;">
      
      <div style="margin-bottom: var(--space-lg); display: flex; align-items: center; justify-content: space-between;">
        <button class="btn btn-secondary" id="back-to-builds-btn">
          ← Back to Builds
        </button>
        <span class="badge badge-accent">
          Difficulty: ${build.difficulty}
        </span>
      </div>

      <div class="glass-panel" style="padding: var(--space-xl); border-color: var(--color-accent);">
        <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
          <img src="${brawler.avatar}" alt="${brawler.name}" style="width: 70px; height: 70px; object-fit: contain;" />
          <div>
            <span class="badge badge-primary">${brawler.name} Pro Configuration</span>
            <h1 style="font-size: 2.25rem; font-weight: 900; color: var(--text-primary); margin-top: 4px;">${build.buildTitle}</h1>
          </div>
        </div>

        <div style="margin-bottom: var(--space-lg);">
          <h3 style="font-size: 1rem; font-weight: 700; color: var(--color-accent); margin-bottom: 4px;">Tactical Explanation</h3>
          <p style="font-size: 1rem; line-height: 1.6; color: var(--text-secondary);">${build.explanation}</p>
        </div>

        <!-- Equipment Grid -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-md); margin-bottom: var(--space-xl);">
          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">RECOMMENDED GADGET</div>
            <div style="font-weight: 800; color: var(--color-accent); font-size: 1.1rem;">🧪 ${build.gadget}</div>
          </div>

          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">STAR POWER</div>
            <div style="font-weight: 800; color: var(--color-primary); font-size: 1.1rem;">⭐ ${build.starPower}</div>
          </div>

          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">GEAR 1</div>
            <div style="font-weight: 800; color: var(--color-success); font-size: 1.1rem;">⚙️ ${build.gear1}</div>
          </div>

          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">GEAR 2</div>
            <div style="font-weight: 800; color: var(--color-secondary); font-size: 1.1rem;">⚙️ ${build.gear2}</div>
          </div>

          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--rarity-hypercharge);">
            <div style="font-size: 0.75rem; color: var(--rarity-hypercharge); font-weight: 700;">HYPERCHARGE</div>
            <div style="font-weight: 800; color: var(--rarity-hypercharge); font-size: 1.1rem;">⚡ ${build.hypercharge}</div>
          </div>
        </div>

        <!-- Recommended Modes -->
        <div style="margin-bottom: var(--space-lg);">
          <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">Recommended Game Modes</h3>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs);">
            ${build.modes.map(m => `<span class="badge badge-primary">${m}</span>`).join('')}
          </div>
        </div>

        <!-- Alternative Build -->
        ${build.altBuild ? `
          <div style="background: var(--color-surface); padding: var(--space-lg); border-radius: var(--radius-lg); border: 1px dashed var(--color-border);">
            <h4 style="font-size: 1rem; font-weight: 800; color: var(--color-accent); margin-bottom: 8px;">🔄 Alternative Build Option: ${build.altBuild.title}</h4>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">
              Gadget: <strong>${build.altBuild.gadget}</strong> • Star Power: <strong>${build.altBuild.starPower}</strong> • Gears: <strong>${build.altBuild.gear1} + ${build.altBuild.gear2}</strong>
            </div>
          </div>
        ` : ''}

      </div>
    </div>
  `;
}

export function bindBuildDetailViewEvents(onNavigate) {
  const btn = document.getElementById('back-to-builds-btn');
  if (btn) {
    btn.addEventListener('click', () => onNavigate('builds'));
  }
}
