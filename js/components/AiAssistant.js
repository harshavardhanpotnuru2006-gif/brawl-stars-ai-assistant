// AI Assistant Coach UI Component - Guidelines Section 24 & 25

import { DIAGNOSTIC_QUESTIONS, generatePersonalizedRecommendation, processAiCoachQuery } from '../services/aiEngine.js';
import { getBrawlers, getBrawlerById } from '../data/brawlers.js';

export function renderAiAssistantView(state, onStateUpdate) {
  const selectedBrawler = getBrawlerById(state.targetBrawlerId);
  const currentStep = state.questionStep || 0;
  const answers = state.answers || {};

  const isQuestionnaireActive = state.isQuestionnaireActive;
  const recommendation = state.recommendation;

  return `
    <div class="ai-coach-card animate-fade-in" style="max-width: 900px; margin: 0 auto;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-md);">
        <div style="display: flex; align-items: center; gap: var(--space-md);">
          <div style="width: 48px; height: 48px; border-radius: var(--radius-full); background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; box-shadow: 0 0 16px var(--color-primary-glow);">
            🤖
          </div>
          <div>
            <h2 style="font-size: 1.35rem; font-weight: 800;">Brawl AI Coach</h2>
            <p style="color: var(--text-secondary); font-size: 0.85rem;">Personalized Build & Tactical Recommendations Engine</p>
          </div>
        </div>

        <div style="display: flex; gap: var(--space-xs);">
          <select id="ai-brawler-select" class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">
            ${getBrawlers().map(b => `<option value="${b.id}" ${b.id === selectedBrawler.id ? 'selected' : ''}>⚔️ ${b.name}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Chat Stream Window -->
      <div id="chat-messages-container" style="min-height: 250px; max-height: 450px; overflow-y: auto; padding-right: var(--space-xs);">
        
        <!-- Welcome Message -->
        <div class="chat-bubble chat-bubble-ai">
          👋 <strong>Hey Teammate!</strong> I'm your AI Coach. What's your target build for <strong>${selectedBrawler.name}</strong>? Let's analyze your account resources to build the optimal loadout.
        </div>

        ${isQuestionnaireActive && currentStep < DIAGNOSTIC_QUESTIONS.length ? `
          <div class="chat-bubble chat-bubble-ai" style="border: 1px solid var(--color-accent);">
            <div style="font-weight: 700; color: var(--color-accent); margin-bottom: 4px;">
              Diagnostic Step ${currentStep + 1} of ${DIAGNOSTIC_QUESTIONS.length}
            </div>
            <p style="font-size: 1rem; font-weight: 600; margin-bottom: var(--space-md);">
              ${DIAGNOSTIC_QUESTIONS[currentStep].question}
            </p>

            <div class="options-group">
              ${DIAGNOSTIC_QUESTIONS[currentStep].options.map((opt, idx) => `
                <button class="questionnaire-option-btn" data-answer-key="${DIAGNOSTIC_QUESTIONS[currentStep].key}" data-answer-val="${opt.value}">
                  👉 ${opt.label}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${recommendation ? `
          <!-- Personalized Recommendation Card (Guidelines Section 25) -->
          <div class="glass-panel" style="padding: var(--space-lg); border-color: var(--color-success); background: rgba(34, 197, 94, 0.08); margin-top: var(--space-md);">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-md);">
              <span class="badge badge-success">✨ Personalized AI Recommendation</span>
              <span style="font-weight: 700; color: var(--color-accent); font-size: 0.85rem;">Meta S-Tier</span>
            </div>

            <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: var(--space-xs);">${recommendation.recommendedBuild.title}</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: var(--space-md);">${recommendation.metaVerdict}</p>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--space-md); margin-bottom: var(--space-lg);">
              <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">RECOMMENDED GADGET</div>
                <div style="font-weight: 700; color: var(--color-accent); font-size: 1.05rem;">🧪 ${recommendation.recommendedBuild.gadget}</div>
              </div>
              <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">STAR POWER</div>
                <div style="font-weight: 700; color: var(--color-primary); font-size: 1.05rem;">⭐ ${recommendation.recommendedBuild.starPower}</div>
              </div>
              <div style="background: var(--color-card); padding: var(--space-md); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">GEARS COMBINATION</div>
                <div style="font-weight: 700; font-size: 0.95rem;">⚙️ ${recommendation.recommendedBuild.gear1} + ${recommendation.recommendedBuild.gear2}</div>
              </div>
            </div>

            <div style="margin-bottom: var(--space-md);">
              <h4 style="font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">Why this is recommended for your account:</h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
                ${recommendation.whyRecommended.map(why => `
                  <li style="display: flex; gap: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">
                    <span>💡</span>
                    <span>${why.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            <div style="display: flex; gap: var(--space-md); margin-top: var(--space-md);">
              <button class="btn btn-primary" id="restart-diagnostic-btn">
                🔄 Re-run Diagnostic
              </button>
            </div>
          </div>
        ` : ''}

      </div>
    </div>
  `;
}

export function bindAiAssistantEvents(state, onStateUpdate) {
  const brawlerSelect = document.getElementById('ai-brawler-select');
  if (brawlerSelect) {
    brawlerSelect.addEventListener('change', (e) => {
      onStateUpdate({
        targetBrawlerId: e.target.value,
        isQuestionnaireActive: true,
        questionStep: 0,
        answers: {},
        recommendation: null
      });
    });
  }

  // Answer selection buttons
  document.querySelectorAll('[data-answer-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-answer-key');
      const rawVal = btn.getAttribute('data-answer-val');
      const val = rawVal === 'true' ? true : rawVal === 'false' ? false : !isNaN(rawVal) ? Number(rawVal) : rawVal;

      const newAnswers = { ...state.answers, [key]: val };
      const nextStep = state.questionStep + 1;

      if (nextStep >= DIAGNOSTIC_QUESTIONS.length) {
        // Complete diagnostic
        const rec = generatePersonalizedRecommendation(state.targetBrawlerId, newAnswers);
        onStateUpdate({
          ...state,
          answers: newAnswers,
          questionStep: nextStep,
          isQuestionnaireActive: false,
          recommendation: rec
        });
      } else {
        onStateUpdate({
          ...state,
          answers: newAnswers,
          questionStep: nextStep
        });
      }
    });
  });

  const restartBtn = document.getElementById('restart-diagnostic-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      onStateUpdate({
        ...state,
        isQuestionnaireActive: true,
        questionStep: 0,
        answers: {},
        recommendation: null
      });
    });
  }
}
