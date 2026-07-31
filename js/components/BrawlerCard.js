// Brawler Card Component - Guidelines Section 18

export function renderBrawlerCard(brawler) {
  const fallbackSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%237B4DFF'/><text x='50' y='65' font-size='55' text-anchor='middle'>⚔️</text></svg>`;

  return `
    <div class="brawler-card" data-brawler-id="${brawler.id}">
      <div class="brawler-card-image-wrap">
        <span class="brawler-rarity-pill" style="background: ${brawler.rarityColor};">
          ${brawler.rarity}
        </span>
        <img 
          src="${brawler.avatar}" 
          alt="${brawler.name}" 
          class="brawler-card-img" 
          loading="lazy" 
          onerror="this.onerror=null; this.src='${fallbackSvg}';" 
        />
      </div>

      <div class="brawler-card-body">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
          <h3 class="brawler-card-name">${brawler.name}</h3>
          <span style="font-size: 1.2rem;">${brawler.icon}</span>
        </div>
        
        <div class="brawler-card-class">${brawler.title} • ${brawler.class}</div>

        <div style="margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-md); border-top: 1px solid var(--color-border-light);">
          <span style="font-size: 0.8rem; color: var(--text-secondary);">HP: ${brawler.health}</span>
          <button class="btn btn-secondary" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;" data-open-brawler="${brawler.id}">
            View Guide →
          </button>
        </div>
      </div>
    </div>
  `;
}
