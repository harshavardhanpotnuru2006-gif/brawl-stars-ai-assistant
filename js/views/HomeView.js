// Homepage View Component - brawl.md & guidelines.md Section 14

import { renderSearchBar, bindSearchBarEvents } from '../components/SearchBar.js';
import { renderBrawlerCard } from '../components/BrawlerCard.js';
import { renderBuildCard } from '../components/BuildCard.js';
import { renderEmptyState } from '../components/EmptyState.js';
import { getBrawlers } from '../data/brawlers.js';
import { BUILDS } from '../data/builds.js';
import { TIER_LIST } from '../data/tierlist.js';
import { NEWS_ARTICLES } from '../data/news.js';

export function renderHomeView(searchResult = null, searchQuery = "") {
  const featuredBrawler = getBrawlers()[0]; // Kenji

  // If a search has been executed
  if (searchResult) {
    const { effectiveQuery, autoCorrect, matchedBrawlers, matchedBuilds, matchedMaps, intent } = searchResult;

    if (matchedBrawlers.length === 0 && matchedBuilds.length === 0 && matchedMaps.length === 0) {
      return `
        <section class="hero-section">
          <h1 class="hero-title">Search Results</h1>
          ${renderSearchBar(searchQuery)}
        </section>
        ${renderEmptyState(searchQuery)}
      `;
    }

    return `
      <section class="hero-section" style="padding-bottom: var(--space-md);">
        <h1 class="hero-title" style="font-size: 2rem;">Search Results for "${effectiveQuery}"</h1>
        ${renderSearchBar(searchQuery)}
      </section>

      ${matchedBrawlers.length > 0 ? `
        <section style="margin-bottom: var(--space-2xl);">
          <div class="section-header">
            <div>
              <h2 class="section-title">⚔️ Matching Brawlers</h2>
            </div>
          </div>
          <div class="cards-grid">
            ${matchedBrawlers.map(b => renderBrawlerCard(b)).join('')}
          </div>
        </section>
      ` : ''}

      ${matchedBuilds.length > 0 ? `
        <section style="margin-bottom: var(--space-2xl);">
          <div class="section-header">
            <div>
              <h2 class="section-title">🛡️ Matching Builds</h2>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--space-lg);">
            ${matchedBuilds.map(b => renderBuildCard(b)).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  // Standard Default Homepage Layout (Guidelines Section 14)
  return `
    <!-- Hero Section -->
    <section class="hero-section">
      <div style="display: inline-flex; align-items: center; gap: 6px; padding: 0.35rem 0.85rem; border-radius: var(--radius-full); background: var(--color-primary-glow); border: 1px solid var(--color-primary); color: #C4B5FD; font-size: 0.8rem; font-weight: 700; margin-bottom: var(--space-md);">
        ✨ Powered by Next-Gen Brawl AI Coach
      </div>
      <h1 class="hero-title">Master Brawl Stars with AI Recommendations</h1>
      <p class="hero-subtitle">
        Intelligent build recommendations, instant counter guides, and personalized account analysis tailored for beginners to pros.
      </p>

      ${renderSearchBar(searchQuery)}
    </section>

    <!-- AI Coach Banner CTA -->
    <section style="margin-bottom: var(--space-2xl);">
      <div class="ai-coach-card animate-glow" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-lg);">
        <div style="max-width: 600px;">
          <span class="badge badge-accent" style="margin-bottom: 8px;">🤖 Instant AI Diagnostics</span>
          <h2 style="font-size: 1.75rem; font-weight: 900; margin-bottom: 8px;">Don't Know What to Upgrade Next?</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">
            Answer 4 quick questions about your Coin budget & Power Level to get a 100% custom S-Tier loadout.
          </p>
        </div>
        <div>
          <button class="btn btn-accent" id="home-ai-cta-btn" style="padding: 0.85rem 1.75rem; font-size: 1.05rem; border-radius: var(--radius-full);">
            Start AI Diagnostic →
          </button>
        </div>
      </div>
    </section>

    <!-- Featured Brawler Section (brawl.md Section Homepage Requirements) -->
    <section style="margin-bottom: var(--space-2xl);">
      <div class="section-header">
        <div>
          <h2 class="section-title">🌟 Featured Meta Brawler</h2>
          <p class="section-subtitle">Top pick of the current Ranked Season</p>
        </div>
      </div>

      <div class="glass-panel" style="padding: var(--space-xl); display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-xl); align-items: center;">
        <div style="text-align: center; position: relative;">
          <span class="badge badge-accent" style="position: absolute; top: 0; left: 0;">S+ Legendary</span>
          <img src="${featuredBrawler.avatar}" alt="${featuredBrawler.name}" style="max-height: 240px; margin: 0 auto; filter: drop-shadow(0 10px 20px rgba(123, 77, 255, 0.4));" />
        </div>

        <div>
          <h3 style="font-size: 2.25rem; font-weight: 900; color: var(--color-accent);">${featuredBrawler.name}</h3>
          <p style="color: var(--text-secondary); font-size: 1rem; margin-bottom: var(--space-md);">${featuredBrawler.title}</p>
          <p style="font-size: 0.95rem; line-height: 1.6; margin-bottom: var(--space-lg);">
            Kenji dominates the current meta with his Life Steal trait and invulnerable Hosomaki Slice Super. Ideal for aggressive Ranked pushes in Brawl Ball and Gem Grab.
          </p>

          <div style="display: flex; gap: var(--space-md);">
            <button class="btn btn-primary" data-open-brawler="${featuredBrawler.id}">
              View Full Guide & Builds
            </button>
            <button class="btn btn-secondary" data-open-counter="${featuredBrawler.id}">
              How to Counter Kenji
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Builds Grid -->
    <section style="margin-bottom: var(--space-2xl);">
      <div class="section-header">
        <div>
          <h2 class="section-title">🛡️ Popular Pro Builds</h2>
          <p class="section-subtitle">High win-rate configurations for Ranked</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--space-lg);">
        ${BUILDS.slice(0, 3).map(build => renderBuildCard(build)).join('')}
      </div>
    </section>

    <!-- Meta Tier List Overview -->
    <section style="margin-bottom: var(--space-2xl);">
      <div class="section-header">
        <div>
          <h2 class="section-title">🏆 Current Meta Tier List</h2>
          <p class="section-subtitle">${TIER_LIST.lastUpdated}</p>
        </div>
      </div>

      <div class="glass-panel" style="padding: var(--space-lg);">
        ${TIER_LIST.tiers.slice(0, 2).map(tier => `
          <div style="margin-bottom: var(--space-lg);">
            <div style="display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-md);">
              <span style="background: ${tier.color}; color: #0F172A; font-weight: 900; padding: 0.35rem 0.85rem; border-radius: var(--radius-sm); font-size: 1.1rem;">
                ${tier.tier} Tier
              </span>
              <span style="font-weight: 700; color: var(--text-secondary);">${tier.label}</span>
            </div>

            <div class="cards-grid">
              ${tier.brawlers.map(b => {
                const fullBrawler = getBrawlers().find(x => x.id === b.id);
                return fullBrawler ? renderBrawlerCard(fullBrawler) : '';
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function bindHomeViewEvents(onSearch, onNavigate, onOpenBrawler, onOpenBuild, onOpenCounter) {
  bindSearchBarEvents(onSearch, () => {});

  const ctaBtn = document.getElementById('home-ai-cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => onNavigate('ai'));
  }

  document.querySelectorAll('[data-open-brawler]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-brawler');
      onOpenBrawler(id);
    });
  });

  document.querySelectorAll('[data-open-build]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-build');
      onOpenBuild(id);
    });
  });

  document.querySelectorAll('[data-open-counter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-counter');
      onOpenCounter(id);
    });
  });
}
