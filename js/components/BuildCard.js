// Build Card Component - Guidelines & Requirements

export function renderBuildCard(build) {
  return `
    <div class="glass-panel" style="padding: var(--space-lg); display: flex; flex-direction: column; height: 100%;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);">
        <span class="badge badge-accent">${build.brawlerName} Build</span>
        <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">Difficulty: ${build.difficulty}</span>
      </div>

      <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: var(--space-xs);">${build.buildTitle}</h3>
      <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: var(--space-md); flex: 1;">
        ${build.explanation}
      </p>

      <div style="background: var(--color-surface); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border); display: flex; flex-direction: column; gap: var(--space-xs); margin-bottom: var(--space-md);">
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: var(--text-muted);">Gadget:</span>
          <strong style="color: var(--color-accent);">🧪 ${build.gadget}</strong>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: var(--text-muted);">Star Power:</span>
          <strong style="color: var(--color-primary);">⭐ ${build.starPower}</strong>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem;">
          <span style="color: var(--text-muted);">Gears:</span>
          <strong style="color: var(--text-primary);">⚙️ ${build.gear1} + ${build.gear2}</strong>
        </div>
      </div>

      <button class="btn btn-secondary" style="width: 100%; font-size: 0.85rem;" data-open-build="${build.id}">
        View Full Build Breakdown →
      </button>
    </div>
  `;
}
