// Main Application Controller & State Manager

import { renderNavbar, bindNavbarEvents } from './components/Navbar.js';
import { renderFooter, bindFooterEvents } from './components/Footer.js';
import { renderFeedbackModal, bindFeedbackModalEvents, openFeedbackModal } from './components/FeedbackModal.js';
import { renderBrawlerCard } from './components/BrawlerCard.js';
import { executeIntelligentSearch } from './services/searchEngine.js';
import { getBrawlers, setBrawlers } from './data/brawlers.js';
import { BUILDS } from './data/builds.js';
import { renderBuildCard } from './components/BuildCard.js';
import { fetchAllBrawlers } from './services/brawlApi.js';

import { renderHomeView, bindHomeViewEvents } from './views/HomeView.js';
import { renderBrawlerDetailView, bindBrawlerDetailViewEvents } from './views/BrawlerDetailView.js';
import { renderBuildDetailView, bindBuildDetailViewEvents } from './views/BuildDetailView.js';
import { renderMapDetailView, bindMapDetailViewEvents } from './views/MapDetailView.js';
import { renderCounterGuideView, bindCounterGuideViewEvents } from './views/CounterGuideView.js';
import { renderAiAssistantView, bindAiAssistantEvents } from './components/AiAssistant.js';
import { renderTierListView, bindTierListViewEvents } from './views/TierListView.js';
import { renderNewsView } from './views/NewsView.js';
import { renderNotFoundView, bindNotFoundViewEvents } from './views/NotFoundView.js';

class App {
  constructor() {
    this.state = {
      activeTab: 'home',
      searchQuery: '',
      searchResult: null,
      selectedBrawlerId: 'kenji',
      selectedBuildId: 'kenji-ranked-s',
      selectedMapId: 'backyard-bowl',
      selectedCounterTarget: 'Kenji',
      aiState: {
        targetBrawlerId: 'kenji',
        isQuestionnaireActive: true,
        questionStep: 0,
        answers: {},
        recommendation: null
      }
    };

    this.init();
  }

  async init() {
    this.render();
    try {
      const apiBrawlers = await fetchAllBrawlers();
      if (apiBrawlers && apiBrawlers.length > 0) {
        setBrawlers(apiBrawlers);
        this.render();
      }
    } catch (e) {
      console.warn("API fetch error on init", e);
    }
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  handleSearch(query) {
    if (!query || query.trim().length === 0) {
      this.setState({ searchQuery: '', searchResult: null });
      return;
    }
    const result = executeIntelligentSearch(query);
    this.setState({ searchQuery: query, searchResult: result, activeTab: 'home' });
  }

  handleNavigate(tab) {
    this.setState({ activeTab: tab, searchResult: null });
  }

  handleOpenBrawler(brawlerId) {
    this.setState({ selectedBrawlerId: brawlerId, activeTab: 'detail-brawler' });
  }

  handleOpenBuild(buildId) {
    this.setState({ selectedBuildId: buildId, activeTab: 'detail-build' });
  }

  handleOpenCounter(brawlerName) {
    this.setState({ selectedCounterTarget: brawlerName, activeTab: 'detail-counter' });
  }

  handleOpenAiWithBrawler(brawlerId) {
    this.setState({
      activeTab: 'ai',
      aiState: {
        targetBrawlerId: brawlerId,
        isQuestionnaireActive: true,
        questionStep: 0,
        answers: {},
        recommendation: null
      }
    });
  }

  render() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    let mainContentHtml = '';

    switch (this.state.activeTab) {
      case 'home':
        mainContentHtml = renderHomeView(this.state.searchResult, this.state.searchQuery);
        break;

      case 'brawlers':
        mainContentHtml = `
          <div class="animate-fade-in">
            <div class="section-header">
              <div>
                <h1 class="section-title">⚔️ Brawler Roster & Guides (${getBrawlers().length} Official Brawlers)</h1>
                <p class="section-subtitle">Live Official API Feed • Stats, Gadgets, Star Powers, Gears & Counter Tactics</p>
              </div>
            </div>
            <div class="cards-grid">
              ${getBrawlers().map(b => renderBrawlerCard(b)).join('')}
            </div>
          </div>
        `;
        break;

      case 'builds':
        mainContentHtml = `
          <div class="animate-fade-in">
            <div class="section-header">
              <div>
                <h1 class="section-title">🛡️ Competitive Pro Builds</h1>
                <p class="section-subtitle">Optimal Gadget, Star Power, and Gear combinations</p>
              </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--space-lg);">
              ${BUILDS.map(b => renderBuildCard(b)).join('')}
            </div>
          </div>
        `;
        break;

      case 'detail-brawler':
        mainContentHtml = renderBrawlerDetailView(this.state.selectedBrawlerId);
        break;

      case 'detail-build':
        mainContentHtml = renderBuildDetailView(this.state.selectedBuildId);
        break;

      case 'maps':
      case 'detail-map':
        mainContentHtml = renderMapDetailView(this.state.selectedMapId);
        break;

      case 'detail-counter':
        mainContentHtml = renderCounterGuideView(this.state.selectedCounterTarget);
        break;

      case 'tierlist':
        mainContentHtml = renderTierListView();
        break;

      case 'ai':
        mainContentHtml = renderAiAssistantView(this.state.aiState, (newAiState) => {
          this.setState({ aiState: newAiState });
        });
        break;

      case 'news':
        mainContentHtml = renderNewsView();
        break;

      case '404':
      default:
        mainContentHtml = renderNotFoundView();
        break;
    }

    appContainer.innerHTML = `
      ${renderNavbar(this.state.activeTab, (tab) => this.handleNavigate(tab))}
      
      <main class="main-content">
        ${mainContentHtml}
      </main>

      ${renderFooter()}
      ${renderFeedbackModal()}
    `;

    // Bind Event Listeners based on current view
    bindNavbarEvents((tab) => this.handleNavigate(tab));
    bindFooterEvents(
      (tab) => this.handleNavigate(tab),
      () => openFeedbackModal()
    );
    bindFeedbackModalEvents();

    if (this.state.activeTab === 'home') {
      bindHomeViewEvents(
        (q) => this.handleSearch(q),
        (tab) => this.handleNavigate(tab),
        (bId) => this.handleOpenBrawler(bId),
        (bldId) => this.handleOpenBuild(bldId),
        (bName) => this.handleOpenCounter(bName)
      );
    } else if (this.state.activeTab === 'detail-brawler') {
      bindBrawlerDetailViewEvents(
        (tab) => this.handleNavigate(tab),
        (bId) => this.handleOpenAiWithBrawler(bId)
      );
    } else if (this.state.activeTab === 'detail-build') {
      bindBuildDetailViewEvents((tab) => this.handleNavigate(tab));
    } else if (this.state.activeTab === 'maps' || this.state.activeTab === 'detail-map') {
      bindMapDetailViewEvents((mId) => this.setState({ selectedMapId: mId, activeTab: 'detail-map' }));
    } else if (this.state.activeTab === 'detail-counter') {
      bindCounterGuideViewEvents((cTarget) => this.setState({ selectedCounterTarget: cTarget, activeTab: 'detail-counter' }));
    } else if (this.state.activeTab === 'tierlist') {
      bindTierListViewEvents((bId) => this.handleOpenBrawler(bId));
    } else if (this.state.activeTab === 'ai') {
      bindAiAssistantEvents(this.state.aiState, (newAiState) => {
        this.setState({ aiState: newAiState });
      });
    } else if (this.state.activeTab === '404') {
      bindNotFoundViewEvents((tab) => this.handleNavigate(tab));
    }

    // Bind global cards clicks on overview lists
    document.querySelectorAll('[data-open-brawler]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-brawler');
        this.handleOpenBrawler(id);
      });
    });

    document.querySelectorAll('[data-open-build]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-build');
        this.handleOpenBuild(id);
      });
    });
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.brawlApp = new App();
});
