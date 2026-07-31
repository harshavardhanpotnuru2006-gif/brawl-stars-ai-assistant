// Skeleton Loader Component - Guidelines Section 31

export function renderSkeletonGrid(count = 3) {
  return `
    <div class="cards-grid">
      ${Array(count).fill(0).map(() => `
        <div class="skeleton-card"></div>
      `).join('')}
    </div>
  `;
}
