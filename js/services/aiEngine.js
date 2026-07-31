// AI Assistant & Recommendation Engine for Brawl Stars AI Assistant

import { getBrawlers, getBrawlerById } from '../data/brawlers.js';
import { BUILDS } from '../data/builds.js';

// Interactive Diagnostic Questionnaire Sequence (brawl.md section "AI Assistant")
export const DIAGNOSTIC_QUESTIONS = [
  {
    key: "powerLevel",
    question: "What Power Level is your brawler currently?",
    options: [
      { label: "Power Level 1 - 8 (Needs Upgrades)", value: 1 },
      { label: "Power Level 9 - 10 (Needs Gears/Star Power)", value: 9 },
      { label: "Power Level 11 (Max Level)", value: 11 }
    ]
  },
  {
    key: "coins",
    question: "How many Coins do you currently have in your wallet?",
    options: [
      { label: "0 - 1,000 Coins (Low Budget)", value: 500 },
      { label: "1,000 - 3,000 Coins (Medium Budget)", value: 2000 },
      { label: "5,000+ Coins (High Budget)", value: 5000 }
    ]
  },
  {
    key: "powerPoints",
    question: "How many Power Points do you have available?",
    options: [
      { label: "Under 1,000 Power Points", value: 500 },
      { label: "1,000 - 2,500 Power Points", value: 1500 },
      { label: "2,500+ Power Points", value: 3000 }
    ]
  },
  {
    key: "hasHypercharge",
    question: "Do you own the Hypercharge for this brawler?",
    options: [
      { label: "Yes, I unlocked Hypercharge!", value: true },
      { label: "No, not unlocked yet.", value: false }
    ]
  },
  {
    key: "gameMode",
    question: "Which Game Mode do you mainly play?",
    options: [
      { label: "Ranked Competitive (Brawl Ball / Gem Grab)", value: "Ranked" },
      { label: "Trophy Pushing (Bounty / Knockout)", value: "Trophy" },
      { label: "Solo / Duo Showdown", value: "Showdown" },
      { label: "Heist Safe Destruction", value: "Heist" }
    ]
  }
];

// Generate Personalized Recommendation with Detailed Rationale
export function generatePersonalizedRecommendation(brawlerId, answers) {
  const brawler = getBrawlerById(brawlerId);
  const build = BUILDS.find(b => b.brawlerId === brawler.id) || BUILDS[0];

  const powerLevel = answers.powerLevel || 9;
  const coins = answers.coins || 2000;
  const hasHypercharge = answers.hasHypercharge || false;
  const mode = answers.gameMode || "Ranked";

  let recommendationPriority = [];
  let detailedRationale = [];

  // Evaluate Upgrade Path vs Budget
  if (powerLevel < 11) {
    if (coins >= 2800) {
      recommendationPriority.push(`Upgrade ${brawler.name} to Power 11 immediately`);
      detailedRationale.push(`Since you have ${coins} coins, spending 2,800 coins to upgrade to Power Level 11 unlocks the second Gear slot and maximum stat multipliers.`);
    } else {
      recommendationPriority.push(`Prioritize buying ${build.gadget} Gadget (1,000 Coins) first`);
      detailedRationale.push(`With a budget of ${coins} coins, buying ${build.gadget} provides the highest immediate gameplay impact per coin spent before spending on level stats.`);
    }
  }

  // Gadget Choice Rationale
  detailedRationale.push(`**Gadget Selection (${build.gadget})**: Essential in ${mode} because ${brawler.gadgets.find(g => g.name === build.gadget)?.tip || "it provides high situational utility"}.`);

  // Star Power Choice Rationale
  detailedRationale.push(`**Star Power Selection (${build.starPower})**: Combos with the current S-Tier meta to grant essential durability and burst synergy.`);

  // Hypercharge Recommendation
  if (!hasHypercharge && coins >= 5000) {
    recommendationPriority.push(`Buy Hypercharge (${brawler.hypercharge.name}) for 5,000 Coins`);
    detailedRationale.push(`Hypercharge is currently S+ Meta defining for ${brawler.name}. It expands the Super impact by boosting Speed by +25% and Damage by +25%.`);
  } else if (hasHypercharge) {
    detailedRationale.push(`**Hypercharge Enabled**: Ensure you stack your Hypercharge with speed boost gadgets during crucial objective pushes in ${mode}.`);
  }

  return {
    brawler,
    recommendedBuild: {
      title: `${brawler.name} Personalized ${mode} Build`,
      gadget: build.gadget,
      starPower: build.starPower,
      gear1: build.gear1,
      gear2: build.gear2,
      hypercharge: brawler.hypercharge.name,
      difficulty: build.difficulty
    },
    priorityActions: recommendationPriority,
    whyRecommended: detailedRationale,
    metaVerdict: `${brawler.name} is currently S-Tier in the ${mode} meta. Following this personalized build yields maximum win-rate efficiency.`
  };
}

// Process AI Coach Prompt Query
export function processAiCoachQuery(userPrompt) {
  const q = userPrompt.toLowerCase();

  let targetBrawler = getBrawlers().find(b => q.includes(b.name.toLowerCase()) || q.includes(b.id)) || getBrawlers()[0];

  // If query is an upgrade evaluation question
  if (q.includes("worth upgrading") || q.includes("upgrade")) {
    return {
      type: "upgrade_analysis",
      brawler: targetBrawler,
      response: `Yes! ${targetBrawler.name} is currently ranked in the S-Tier meta. Upgrading ${targetBrawler.name} yields extreme value for Ranked and Trophy pushing due to strong base stats and versatile hypercharge synergy.`,
      followUpNeeded: true
    };
  }

  // If query asks for best build directly
  if (q.includes("build") || q.includes("gadget") || q.includes("star power")) {
    return {
      type: "build_query",
      brawler: targetBrawler,
      response: `I can build the perfect personalized configuration for your ${targetBrawler.name}! Let's check your current coin budget and account level to tailor the optimal build.`,
      followUpNeeded: true
    };
  }

  // Counter advice query
  if (q.includes("counter")) {
    return {
      type: "counter_advice",
      brawler: targetBrawler,
      response: `To effectively counter ${targetBrawler.name}, keep a distance buffer and pick hard CC or shotgun brawlers like Shelly or Surge who can interrupt dashes.`,
      followUpNeeded: false
    };
  }

  return {
    type: "general",
    brawler: targetBrawler,
    response: `Hello teammate! I'm your AI Brawl Coach. Ask me for personalized build recommendations, counter tactics, or map picks for any brawler!`,
    followUpNeeded: false
  };
}
