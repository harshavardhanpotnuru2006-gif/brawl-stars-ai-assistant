// Feedback Modal Component

export function renderFeedbackModal() {
  return `
    <div id="feedback-modal-overlay" style="display: none; position: fixed; inset: 0; z-index: 1000; background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(8px); align-items: center; justify-content: center; padding: var(--space-md);">
      <div class="glass-panel animate-fade-in" style="max-width: 500px; width: 100%; padding: var(--space-xl); position: relative; border-color: var(--color-primary);">
        <button id="close-feedback-modal" style="position: absolute; top: 16px; right: 16px; font-size: 1.2rem; color: var(--text-muted);">✕</button>

        <h3 style="font-size: 1.35rem; font-weight: 800; margin-bottom: var(--space-xs);">💬 Submit Feedback</h3>
        <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: var(--space-lg);">
          Help us improve the Brawl Stars AI Assistant! Let us know how the AI recommendations worked for your builds.
        </p>

        <form id="feedback-form">
          <div style="margin-bottom: var(--space-md);">
            <label style="display: block; font-size: 0.8rem; font-weight: 700; margin-bottom: 4px; color: var(--text-secondary);">Rate AI Recommendation Accuracy</label>
            <select class="btn btn-secondary" style="width: 100%; text-align: left;" required>
              <option value="5">⭐⭐⭐⭐⭐ 5/5 - Perfect Build Rationale</option>
              <option value="4">⭐⭐⭐⭐ 4/5 - Very Helpful</option>
              <option value="3">⭐⭐⭐ 3/5 - Good</option>
              <option value="2">⭐⭐ 2/5 - Needs Improvement</option>
            </select>
          </div>

          <div style="margin-bottom: var(--space-lg);">
            <label style="display: block; font-size: 0.8rem; font-weight: 700; margin-bottom: 4px; color: var(--text-secondary);">Your Comments</label>
            <textarea class="btn btn-secondary" style="width: 100%; height: 100px; text-align: left; padding: var(--space-sm);" placeholder="Tell us what features or build guides you'd like added next..."></textarea>
          </div>

          <button type="submit" class="btn btn-accent" style="width: 100%;">
            Send Feedback
          </button>
        </form>
      </div>
    </div>
  `;
}

export function bindFeedbackModalEvents() {
  const overlay = document.getElementById('feedback-modal-overlay');
  const closeBtn = document.getElementById('close-feedback-modal');
  const form = document.getElementById('feedback-form');

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
    });
  }

  if (form && overlay) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Thank you for your feedback! Your input helps train our AI Assistant engine.");
      overlay.style.display = 'none';
    });
  }
}

export function openFeedbackModal() {
  const overlay = document.getElementById('feedback-modal-overlay');
  if (overlay) overlay.style.display = 'flex';
}
