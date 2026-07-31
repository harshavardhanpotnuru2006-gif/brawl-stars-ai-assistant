// Brawler Detail View Component - Mandated 21 Requirements in brawl.md

import { getBrawlerById } from '../data/brawlers.js';

export function renderBrawlerDetailView(brawlerId) {
  const brawler = getBrawlerById(brawlerId);

  return `
    <div class="animate-fade-in" style="max-width: 1100px; margin: 0 auto;">
      
      <!-- Top Navigation Back Header -->
      <div style="margin-bottom: var(--space-lg); display: flex; align-items: center; justify-content: space-between;">
        <button class="btn btn-secondary" id="back-to-brawlers-btn">
          ← Back to Brawlers
        </button>
        <span class="badge badge-accent" style="background: ${brawler.rarityColor}; color: #0F172A;">
          ${brawler.rarity} ${brawler.class}
        </span>
      </div>

      <!-- Hero Header (Requirements 1-3) -->
      <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl); display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-xl); align-items: center;">
        <div style="text-align: center;">
          <img src="${brawler.avatar}" alt="${brawler.name}" style="max-height: 260px; margin: 0 auto; filter: drop-shadow(0 10px 25px rgba(0,0,0,0.6));" />
        </div>

        <div>
          <h1 style="font-size: 2.75rem; font-weight: 900; color: var(--text-primary); mb-1">${brawler.name}</h1>
          <p style="color: var(--color-accent); font-size: 1.1rem; font-weight: 600; margin-bottom: var(--space-md);">${brawler.title}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-bottom: var(--space-lg);">
            <span class="badge badge-primary">HP: ${brawler.health}</span>
            <span class="badge badge-success">Trait: ${brawler.trait}</span>
          </div>

          <div style="display: flex; gap: var(--space-md);">
            <button class="btn btn-accent" id="brawler-ai-recommend-btn" data-brawler="${brawler.id}">
              🤖 Get Personalized AI Build
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Grid (Requirements 4, 5, 6, 7, 8) -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--space-lg); margin-bottom: var(--space-xl);">
        
        <!-- Main Attack (Requirement 5) -->
        <div class="glass-panel" style="padding: var(--space-lg);">
          <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--color-accent); margin-bottom: var(--space-sm); display: flex; align-items: center; gap: 8px;">
            <span>⚔️</span> Main Attack: ${brawler.attack.name}
          </h3>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: var(--space-sm);"><strong>Damage:</strong> ${brawler.attack.damage}</p>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: var(--space-sm);"><strong>Range:</strong> ${brawler.attack.range}</p>
          <p style="font-size: 0.95rem; color: var(--text-secondary);"><strong>Reload Speed:</strong> ${brawler.attack.reloadSpeed}</p>
        </div>

        <!-- Super Ability (Requirement 6) -->
        <div class="glass-panel" style="padding: var(--space-lg);">
          <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--color-primary); margin-bottom: var(--space-sm); display: flex; align-items: center; gap: 8px;">
            <span>💥</span> Super: ${brawler.super.name}
          </h3>
          <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: var(--space-sm);"><strong>Damage:</strong> ${brawler.super.damage}</p>
          <p style="font-size: 0.9rem; line-height: 1.5; color: var(--text-secondary);">${brawler.super.description}</p>
        </div>

        <!-- Hypercharge (Requirement 8) -->
        <div class="glass-panel" style="padding: var(--space-lg); border-color: var(--rarity-hypercharge); background: rgba(181, 55, 255, 0.08);">
          <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--rarity-hypercharge); margin-bottom: var(--space-sm); display: flex; align-items: center; gap: 8px;">
            <span>⚡</span> Hypercharge: ${brawler.hypercharge.name}
          </h3>
          <p style="font-size: 0.9rem; line-height: 1.5; color: var(--text-secondary); margin-bottom: var(--space-sm);">${brawler.hypercharge.description}</p>
          <span class="badge" style="background: rgba(181, 55, 255, 0.2); color: var(--rarity-hypercharge); border: 1px solid var(--rarity-hypercharge);">
            Boosts: ${brawler.hypercharge.statBoost}
          </span>
        </div>
      </div>

      <!-- Gadgets & Star Powers & Gears (Requirements 9, 10, 11) -->
      <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl);">
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-lg);">🧪 Loadout Equipment Specs</h2>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-lg);">
          <div>
            <h3 style="font-size: 1.1rem; color: var(--color-accent); margin-bottom: var(--space-md);">Gadgets (Req #9)</h3>
            ${brawler.gadgets.map(g => `
              <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border); margin-bottom: var(--space-md);">
                <strong style="color: var(--text-primary); font-size: 0.95rem;">${g.name}</strong>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 4px 0;">${g.description}</p>
                <div style="font-size: 0.75rem; color: var(--color-accent);">💡 Pro Tip: ${g.tip}</div>
              </div>
            `).join('')}
          </div>

          <div>
            <h3 style="font-size: 1.1rem; color: var(--color-primary); margin-bottom: var(--space-md);">Star Powers (Req #10)</h3>
            ${brawler.starPowers.map(sp => `
              <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border); margin-bottom: var(--space-md);">
                <strong style="color: var(--text-primary); font-size: 0.95rem;">${sp.name}</strong>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 4px 0;">${sp.description}</p>
                <div style="font-size: 0.75rem; color: var(--color-primary);">💡 Pro Tip: ${sp.tip}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Gears (Requirement 11) -->
        <div style="margin-top: var(--space-md);">
          <h3 style="font-size: 1.1rem; color: var(--color-success); margin-bottom: var(--space-sm);">Recommended Gears (Req #11)</h3>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm);">
            ${brawler.gears.map(gear => `
              <div style="background: var(--color-surface); padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); font-size: 0.85rem;">
                <strong style="color: var(--text-primary);">${gear.name}</strong> (${gear.type}): ${gear.description}
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Best Build & Modes & Maps & Teammates (Requirements 12, 13, 14, 15) -->
      <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl); border-color: var(--color-accent);">
        <span class="badge badge-accent" style="margin-bottom: var(--space-xs);">Requirement #12</span>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-xs);">${brawler.bestBuild.name}</h2>
        <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: var(--space-lg);">${brawler.bestBuild.explanation}</p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-md); margin-bottom: var(--space-lg);">
          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md);">
            <div style="font-size: 0.75rem; color: var(--text-muted);">BEST MAPS (Req #13)</div>
            <div style="font-weight: 700; color: var(--color-accent); font-size: 0.95rem;">${brawler.bestMaps.join(', ')}</div>
          </div>
          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md);">
            <div style="font-size: 0.75rem; color: var(--text-muted);">BEST MODES (Req #14)</div>
            <div style="font-weight: 700; color: var(--color-primary); font-size: 0.95rem;">${brawler.bestModes.join(', ')}</div>
          </div>
          <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md);">
            <div style="font-size: 0.75rem; color: var(--text-muted);">BEST TEAMMATES (Req #15)</div>
            <div style="font-weight: 700; color: var(--color-success); font-size: 0.95rem;">${brawler.bestTeammates.join(', ')}</div>
          </div>
        </div>
      </div>

      <!-- Counters & Matchups (Requirement 16) -->
      <div class="glass-panel" style="padding: var(--space-xl); margin-bottom: var(--space-xl);">
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-md);">🥊 Matchups & Counter Matrix (Req #16)</h2>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-lg);">
          <div style="background: rgba(34, 197, 94, 0.1); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-success);">
            <h3 style="color: var(--color-success); font-size: 1rem; margin-bottom: 8px;">✅ Easy Matchups (${brawler.name} Counters)</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${brawler.counters.map(c => `<span class="badge badge-success">${c}</span>`).join('')}
            </div>
          </div>

          <div style="background: rgba(239, 68, 68, 0.1); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-error);">
            <h3 style="color: var(--color-error); font-size: 1rem; margin-bottom: 8px;">⚠️ Hard Matchups (Countered By)</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${brawler.counterBy.map(cb => `<span class="badge" style="background: rgba(239, 68, 68, 0.2); color: var(--color-error); border: 1px solid var(--color-error);">${cb}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Strengths, Weaknesses, Tips & Balance Changes (Requirements 17, 18, 19, 20, 21) -->
      <div class="glass-panel" style="padding: var(--space-xl);">
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-lg);">🧠 Strategy, Tips & Patch Notes</h2>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-lg); margin-bottom: var(--space-lg);">
          <div>
            <h3 style="color: var(--color-success); font-size: 1rem; margin-bottom: 8px;">Strengths (Req #17)</h3>
            <ul style="list-style: square; padding-left: 20px; font-size: 0.9rem; color: var(--text-secondary);">
              ${brawler.strengths.map(s => `<li style="margin-bottom: 4px;">${s}</li>`).join('')}
            </ul>
          </div>

          <div>
            <h3 style="color: var(--color-error); font-size: 1rem; margin-bottom: 8px;">Weaknesses (Req #18)</h3>
            <ul style="list-style: square; padding-left: 20px; font-size: 0.9rem; color: var(--text-secondary);">
              ${brawler.weaknesses.map(w => `<li style="margin-bottom: 4px;">${w}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-lg); margin-bottom: var(--space-lg);">
          <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md);">
            <h3 style="color: var(--color-accent); font-size: 1rem; margin-bottom: 8px;">🌱 Beginner Tips (Req #19)</h3>
            <ul style="list-style: circle; padding-left: 20px; font-size: 0.85rem; color: var(--text-secondary);">
              ${brawler.beginnerTips.map(bt => `<li style="margin-bottom: 4px;">${bt}</li>`).join('')}
            </ul>
          </div>

          <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md);">
            <h3 style="color: var(--color-primary); font-size: 1rem; margin-bottom: 8px;">⚡ Advanced Tips (Req #20)</h3>
            <ul style="list-style: circle; padding-left: 20px; font-size: 0.85rem; color: var(--text-secondary);">
              ${brawler.advancedTips.map(at => `<li style="margin-bottom: 4px;">${at}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Balance Changes (Requirement 21) -->
        <div>
          <h3 style="color: var(--text-primary); font-size: 1.1rem; margin-bottom: 8px;">📜 Latest Balance Changes (Req #21)</h3>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${brawler.balanceChanges.map(bc => `
              <div style="background: var(--color-surface); padding: 0.6rem var(--space-md); border-radius: var(--radius-sm); font-size: 0.85rem; display: flex; justify-content: space-between;">
                <span style="color: var(--color-accent); font-weight: 700;">${bc.date}</span>
                <span style="color: var(--text-secondary);">${bc.change}</span>
              </div>
            `).join('')}
          </div>
        </div>

      </div>

    </div>
  `;
}

export function bindBrawlerDetailViewEvents(onNavigate, onOpenAiWithBrawler) {
  const backBtn = document.getElementById('back-to-brawlers-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => onNavigate('brawlers'));
  }

  const aiBtn = document.getElementById('brawler-ai-recommend-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => {
      const bId = aiBtn.getAttribute('data-brawler');
      onOpenAiWithBrawler(bId);
    });
  }
}
