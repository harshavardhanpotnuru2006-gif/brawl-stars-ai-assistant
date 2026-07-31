// Intelligent Search & Natural Language NLP Engine for Brawl Stars AI Assistant

import { getBrawlers } from '../data/brawlers.js';
import { BUILDS } from '../data/builds.js';
import { MAPS } from '../data/maps.js';
import { COUNTER_GUIDES } from '../data/counters.js';

// Levenshtein Distance for Typo Correction
export function editDistance(s1, s2) {
  s1 = s1.toLowerCase();
  s2 = s2.toLowerCase();
  const costs = [];
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else if (j > 0) {
        let newValue = costs[j - 1];
        if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[s2.length] = lastValue;
  }
  return costs[s2.length];
}

// Known Brawler Alias Mapping & Auto-correction Dictionary (brawl.md specs)
const TYPO_MAP = {
  "kenjy": "Kenji",
  "kenj": "Kenji",
  "kenji": "Kenji",
  "kolt": "Colt",
  "clot": "Colt",
  "sheli": "Shelly",
  "shelly": "Shelly",
  "piper": "Piper",
  "pariper": "Piper",
  "frnk": "Frank",
  "frank": "Frank",
  "serge": "Surge",
  "surge": "Surge",
  "mortis": "Mortis",
  "morts": "Mortis"
};

// Search History Management
const HISTORY_KEY = "brawl_ai_search_history_v1";

export function getSearchHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : ["Best Kenji Build", "How do I counter Surge?", "Best Maps for Piper"];
  } catch (e) {
    return ["Best Kenji Build", "How do I counter Surge?", "Best Maps for Piper"];
  }
}

export function saveSearchQuery(query) {
  if (!query || query.trim().length < 2) return;
  const history = getSearchHistory();
  const cleaned = query.trim();
  const updated = [cleaned, ...history.filter(q => q.toLowerCase() !== cleaned.toLowerCase())].slice(0, 8);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (e) {}
}

// Auto-correction Engine (brawl.md section "Auto Correction")
export function detectAutoCorrection(query) {
  if (!query) return null;
  const tokens = query.trim().toLowerCase().split(/\s+/);
  const brawlers = getBrawlers();
  const brawlerNameSet = new Set(brawlers.map(b => b.name.toLowerCase()));

  for (let token of tokens) {
    // If token is ALREADY an exact match of a brawler name, DO NOT auto-correct!
    if (brawlerNameSet.has(token)) {
      return null;
    }

    if (TYPO_MAP[token] && TYPO_MAP[token].toLowerCase() !== token) {
      const correctedBrawler = TYPO_MAP[token];
      return {
        original: token,
        corrected: correctedBrawler,
        correctedQuery: query.replace(new RegExp(token, "i"), correctedBrawler)
      };
    }
    
    // Check fuzzy distance against brawler names
    for (let b of brawlers) {
      const dist = editDistance(token, b.name);
      if (dist > 0 && dist <= 2 && token.length >= 4) {
        return {
          original: token,
          corrected: b.name,
          correctedQuery: query.replace(new RegExp(token, "i"), b.name)
        };
      }
    }
  }
  return null;
}

// Instant Autocomplete Suggestions Generator (<200ms)
export function getAutocompleteSuggestions(query) {
  if (!query || query.trim().length === 0) return [];
  const q = query.trim().toLowerCase();
  
  const suggestions = [];

  // Match Brawler names
  getBrawlers().forEach(b => {
    if (b.name.toLowerCase().startsWith(q) || b.name.toLowerCase().includes(q)) {
      suggestions.push({ text: b.name, type: "Brawler", targetId: b.id });
      suggestions.push({ text: `Best ${b.name} Build`, type: "Build", targetId: b.id });
      suggestions.push({ text: `Best Maps for ${b.name}`, type: "Maps", targetId: b.id });
      suggestions.push({ text: `How to counter ${b.name}?`, type: "Counter", targetId: b.id });
      suggestions.push({ text: `Is ${b.name} worth upgrading?`, type: "AI Coach", targetId: b.id });
    }
  });

  // Match Intent Keywords
  if (q.includes("build") || q.includes("gadget") || q.includes("gear")) {
    suggestions.push({ text: "Best Kenji Build", type: "Build", targetId: "kenji" });
    suggestions.push({ text: "Best Frank Build", type: "Build", targetId: "frank" });
    suggestions.push({ text: "Best Colt Build", type: "Build", targetId: "colt" });
  }

  if (q.includes("counter")) {
    suggestions.push({ text: "How do I counter Surge?", type: "Counter", targetId: "surge" });
    suggestions.push({ text: "How to counter Kenji?", type: "Counter", targetId: "kenji" });
    suggestions.push({ text: "How to counter Mortis?", type: "Counter", targetId: "mortis" });
  }

  // Deduplicate and slice top 6 suggestions
  const seen = new Set();
  return suggestions.filter(s => {
    if (seen.has(s.text)) return false;
    seen.add(s.text);
    return true;
  }).slice(0, 6);
}

// Main Intelligent Search Execution
export function executeIntelligentSearch(rawQuery) {
  const query = rawQuery.trim();
  saveSearchQuery(query);
  
  const autoCorrect = detectAutoCorrection(query);
  const effectiveQuery = autoCorrect ? autoCorrect.correctedQuery : query;
  const qLower = effectiveQuery.toLowerCase();

  // Intent Parsing
  let intent = "general";
  let targetBrawler = null;

  // Identify Target Brawler
  for (let b of getBrawlers()) {
    if (qLower.includes(b.name.toLowerCase()) || qLower.includes(b.id)) {
      targetBrawler = b;
      break;
    }
  }

  // Detect specific intent
  if (qLower.includes("build") || qLower.includes("gadget") || qLower.includes("star power") || qLower.includes("gear")) {
    intent = "build";
  } else if (qLower.includes("counter") || qLower.includes("defeat") || qLower.includes("beat")) {
    intent = "counter";
  } else if (qLower.includes("map") || qLower.includes("mode") || qLower.includes("where")) {
    intent = "map";
  } else if (qLower.includes("upgrade") || qLower.includes("worth") || qLower.includes("coin") || qLower.includes("power level")) {
    intent = "upgrade";
  }

  // Match Brawler Results
  let matchedBrawlers = getBrawlers().filter(b => 
    b.name.toLowerCase().includes(qLower) || 
    b.class.toLowerCase().includes(qLower) || 
    b.rarity.toLowerCase().includes(qLower)
  );

  if (targetBrawler && !matchedBrawlers.some(b => b.id === targetBrawler.id)) {
    matchedBrawlers.unshift(targetBrawler);
  }

  // Match Build Results
  let matchedBuilds = BUILDS.filter(b => 
    b.brawlerName.toLowerCase().includes(qLower) || 
    b.buildTitle.toLowerCase().includes(qLower)
  );

  // Match Map Results
  let matchedMaps = MAPS.filter(m => 
    m.name.toLowerCase().includes(qLower) || 
    m.gameMode.toLowerCase().includes(qLower) ||
    m.recommendedBrawlers.some(rb => rb.toLowerCase().includes(qLower))
  );

  // Related Suggestions
  const relatedSuggestions = [
    targetBrawler ? `Best Gadget for ${targetBrawler.name}` : "Best Kenji Build",
    targetBrawler ? `Is ${targetBrawler.name} worth upgrading?` : "Is Kenji worth upgrading?",
    targetBrawler ? `How to counter ${targetBrawler.name}?` : "How do I counter Surge?",
    targetBrawler ? `Best Maps for ${targetBrawler.name}` : "Best Maps for Piper"
  ];

  return {
    query: rawQuery,
    effectiveQuery,
    autoCorrect,
    intent,
    targetBrawler,
    matchedBrawlers,
    matchedBuilds,
    matchedMaps,
    relatedSuggestions
  };
}
