# Brawl Stars AI Assistant

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-orange.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)
![Tech Stack](https://img.shields.io/badge/tech--stack-HTML5%20%7C%20CSS3%20%7C%20JS--ES6+-informational)

An intelligent, next-generation AI companion web application for Brawl Stars. Unlike traditional static wikis, the Brawl Stars AI Assistant acts as a personalized gameplay coach — providing natural language intent recognition, tailored brawler recommendations, build optimization based on player progression, dynamic counter guides, and real-time meta insights.

---

## Project Overview

The primary goal of **Brawl Stars AI Assistant** is to help beginners level up faster and help experienced players optimize their competitive gameplay. Built around an "AI-First" and "Mobile-First" philosophy, the web application understands natural language queries, handles typos gracefully, auto-suggests search intents, and prompts users for contextual details (such as coin budget, power levels, owned gadgets, and hypercharges) to output optimal build and strategy recommendations.

---

## Key Features

- 🔍 **Intelligent Search Engine**:
  - Natural language intent recognition (e.g., *"Best build for Kenji"*, *"How to counter Surge?"*).
  - Built-in typo correction and fuzzy matching (e.g., auto-corrects `kenjy` $\rightarrow$ `Kenji`, `sheli` $\rightarrow$ `Shelly`).
  - Real-time search suggestions and recent query history.
- 🤖 **Interactive AI Recommendation Assistant**:
  - Analyzes player-specific parameters: Coin budget, Power Points, Power Level, Hypercharge status, and main game modes.
  - Generates personalized upgrade priorities and build advice with rationale.
- 🗡️ **Comprehensive Brawler Guides**:
  - Detailed profiles including stat breakdown, Star Powers, Gadgets, Gears, Hypercharge, counters, synergies, and advanced tips.
- 🛡️ **Counter Strategy Engine**:
  - Positioning strategies, hard and soft counters, and team composition advice for every match-up.
- 🏆 **Dynamic Meta & Tier Lists**:
  - Tier list rankings per game mode and real-time balance change analysis.
- 📱 **Fast & Responsive UI**:
  - Dynamic visual styling with dark mode aesthetics, CSS design tokens, smooth micro-animations, and high contrast accessibility.

---

## Screenshots

> *UI Screenshots coming soon!*

| Homepage Hero & Search | Brawler Profile View |
| :---: | :---: |
| ![Homepage Placeholder](https://via.placeholder.com/600x350/0f172a/38bdf8?text=Brawl+Stars+AI+Homepage) | ![Brawler Profile Placeholder](https://via.placeholder.com/600x350/0f172a/38bdf8?text=Brawler+Detail+View) |

---

## Technology Stack

- **Core**: HTML5, Vanilla JavaScript (ES Modules)
- **Styling**: Vanilla CSS3 (Custom Properties, Design System Tokens, CSS Grid & Flexbox)
- **Architecture**: Single-Page Application (SPA) Router, Component-Driven Views, Data & Service Layer
- **Icons & Assets**: Scalable SVG vectors & custom web components

---

## Architecture Overview

```mermaid
graph TD
    User([User Request]) --> Router[App Router (app.js)]
    Router --> Home[HomeView]
    Router --> Detail[BrawlerDetailView]
    Router --> Build[BuildDetailView]
    Router --> Tier[TierListView]
    Router --> Counter[CounterGuideView]
    
    Home --> Search[Search Engine Service]
    Home --> AI[AI Recommendation Engine]
    Search --> Data[Brawler Data Store]
    AI --> Data
```

---

## Folder Structure

```text
Brawl_Stars/
├── index.html                  # Main application entry point & container
├── brawl.md                    # System requirements & project specification
├── guidelines.md               # UI/UX & design system guidelines
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
├── js/
│   ├── app.js                  # Application initialization & client router
│   ├── components/             # Reusable UI web components & widgets
│   ├── data/                   # Brawler statistics, meta data & builds
│   ├── services/               # Search engine, AI recommendation & intent parser
│   └── views/                  # View pages (Home, BrawlerDetail, BuildDetail, etc.)
└── styles/
    ├── design-tokens.css       # CSS custom properties (colors, typography, spacing)
    ├── components.css          # Styling for individual UI components
    └── main.css                # Global stylesheet & responsive layout rules
```

---

## Installation Instructions

No build steps or complex node setups are strictly required. You can clone and serve the application immediately using any standard web server.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/harshavardhanpotnuru2006-gif/brawl-stars-ai-assistant.git
   cd brawl-stars-ai-assistant
   ```

2. **Open directly or serve locally**:
   - Option A: Open `index.html` in your web browser.
   - Option B: Use a local development server like VS Code Live Server or Python's HTTP server:
     ```bash
     python -m http.server 8000
     ```

---

## Environment Setup

The application operates fully client-side out of the box with zero external API dependencies required for core functionality. 

---

## Running the Project

Navigate to `http://localhost:8000` (or open `index.html`) in any modern modern evergreen web browser (Chrome, Firefox, Edge, Safari).

---

## Build Instructions

As a modern Vanilla JavaScript project utilizing native ES Modules, no transpilation or bundler step (e.g. Webpack/Vite) is mandatory for local preview. 

To create a production static deployment:
- Minify assets (`css`, `js`) if desired.
- Ensure all relative paths match the target deployment server (e.g. GitHub Pages or Vercel).

---

## AI Features

1. **Intent Parsing Engine**:
   - Classifies query intent into categories: `BUILD_RECOMMENDATION`, `COUNTER_GUIDE`, `MAP_STRATEGY`, or `STAT_LOOKUP`.
2. **Auto-Correction & Fuzzy Search**:
   - Levenshtein-distance based typo correction mapping misspellings (`kenjy`, `sheli`, `kolt`) to correct brawler entries.
3. **Interactive Questionnaire Engine**:
   - Dynamically evaluates user resources (Coins, Power Points, Power Level) to formulate optimal upgrade paths.

---

## Future Improvements

- [ ] Interactive Draft Assistant for Ranked matches.
- [ ] Match Replay File Analysis & OCR stats reader.
- [ ] Voice Search integration for hands-free querying during gameplay.
- [ ] Community Guide submission & voting platform.

---

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'feat: add AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## License

Distributed under the MIT License. See [`LICENSE`](file:///c:/Users/vardhan/OneDrive/Documents/Anti%20Gravity/Brawl_Stars/LICENSE) for details.

---

## Author

**Harshavardhan Potnuru**
- GitHub: [@harshavardhanpotnuru2006-gif](https://github.com/harshavardhanpotnuru2006-gif)
