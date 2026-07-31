// Intelligent Search Bar Component - Guidelines Section 16 & 17

import { getAutocompleteSuggestions, detectAutoCorrection, getSearchHistory } from '../services/searchEngine.js';

export function renderSearchBar(query = "") {
  const history = getSearchHistory();

  return `
    <div class="search-bar-wrapper">
      <div class="search-bar-container" id="search-container">
        <span style="font-size: 1.3rem; margin-right: 0.25rem;">🔍</span>
        <input 
          type="text" 
          id="main-search-input" 
          class="search-input" 
          placeholder="Search any Brawler, Build, Map, or ask anything..."
          value="${query}"
          autocomplete="off"
        />
        <button class="btn btn-primary" id="search-submit-btn" style="border-radius: var(--radius-full); padding: 0.5rem 1.25rem;">
          Search
        </button>
      </div>

      <div class="search-suggestions-dropdown" id="search-suggestions" style="display: none;"></div>

      <div id="auto-correct-container"></div>

      <div class="trending-tags">
        <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600; margin-right: 4px;">Trending:</span>
        <span class="trending-chip" data-search="Kenji">⚔️ Kenji</span>
        <span class="trending-chip" data-search="Best Kenji Build">🛡️ Best Kenji Build</span>
        <span class="trending-chip" data-search="Best Maps for Piper">🗺️ Best Maps for Piper</span>
        <span class="trending-chip" data-search="How do I counter Surge?">🥊 Counter Surge</span>
        <span class="trending-chip" data-search="Is Kenji worth upgrading?">📈 Upgrade Kenji?</span>
      </div>
    </div>
  `;
}

export function bindSearchBarEvents(onSearch, onSelectSuggestion) {
  const input = document.getElementById('main-search-input');
  const suggestionsBox = document.getElementById('search-suggestions');
  const autoCorrectBox = document.getElementById('auto-correct-container');
  const submitBtn = document.getElementById('search-submit-btn');

  if (!input) return;

  const handleInput = () => {
    const val = input.value;
    if (!val || val.trim().length === 0) {
      suggestionsBox.style.display = 'none';
      autoCorrectBox.innerHTML = '';
      return;
    }

    // Instant Autocomplete (<200ms)
    const suggestions = getAutocompleteSuggestions(val);
    if (suggestions.length > 0) {
      suggestionsBox.innerHTML = suggestions.map(s => `
        <div class="suggestion-item" data-suggestion="${s.text}">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span>🔍</span>
            <span style="font-weight: 600;">${s.text}</span>
          </div>
          <span class="badge badge-primary">${s.type}</span>
        </div>
      `).join('');
      suggestionsBox.style.display = 'block';

      document.querySelectorAll('[data-suggestion]').forEach(el => {
        el.addEventListener('click', () => {
          const selectedText = el.getAttribute('data-suggestion');
          input.value = selectedText;
          suggestionsBox.style.display = 'none';
          onSearch(selectedText);
        });
      });
    } else {
      suggestionsBox.style.display = 'none';
    }

    // Auto-correction Preview
    const autoCorrect = detectAutoCorrection(val);
    if (autoCorrect) {
      autoCorrectBox.innerHTML = `
        <div class="auto-correct-banner">
          <div>
            ✨ Showing results for <strong style="color: var(--color-accent);">${autoCorrect.corrected}</strong> instead of <em>"${autoCorrect.original}"</em>
          </div>
          <button class="btn btn-secondary" style="padding: 0.25rem 0.6rem; font-size: 0.75rem;" id="revert-autocorrect-btn">
            Search "${autoCorrect.original}"
          </button>
        </div>
      `;
    } else {
      autoCorrectBox.innerHTML = '';
    }
  };

  input.addEventListener('input', handleInput);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      suggestionsBox.style.display = 'none';
      onSearch(input.value);
    }
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      suggestionsBox.style.display = 'none';
      onSearch(input.value);
    });
  }

  // Bind Trending Chips
  document.querySelectorAll('.trending-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-search');
      input.value = q;
      onSearch(q);
    });
  });
}
