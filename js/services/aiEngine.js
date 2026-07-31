// AI Assistant & Recommendation Engine for Brawl Stars AI Assistant

import { getBrawlers, getBrawlerById } from '../data/brawlers.js';
import { BUILDS } from '../data/builds.js';
import { fetchGeminiRecommendation } from './geminiService.js';
import { validateAndSanitizeRecommendation } from './recommendationValidator.js';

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

// Asynchronous Gemini-Powered Recommendation Generator with Resilient Validation & Fallback
export async function generatePersonalizedRecommendation(brawlerId, answers) {
  const brawler = getBrawlerById(brawlerId);

  try {
    // 1. Attempt Gemini API Recommendation
    const rawGeminiRec = await fetchGeminiRecommendation(brawler, answers);
    
    // 2. Validate and Sanitize Output (Guarantees zero cross-brawler mixing)
    const sanitized = validateAndSanitizeRecommendation(rawGeminiRec, brawler, answers);
    return sanitized;

  } catch (err) {
    console.warn(`Gemini AI Recommendation failed for ${brawler.name}, using accurate local fallback engine. Error:`, err);

    // 3. Fallback to Local Brawler-Specific Recommendation Engine
    const fallbackRec = generateLocalFallbackRecommendation(brawler, answers);
    return validateAndSanitizeRecommendation(fallbackRec, brawler, answers);
  }
}

// Brawler-Specific Local Recommendation Engine (Guarantees zero mixing)
function generateLocalFallbackRecommendation(brawler, answers) {
  // Check if explicit build exists in BUILDS matching brawlerId
  const matchingBuild = BUILDS.find(b => b.brawlerId === brawler.id || b.brawlerName?.toLowerCase() === brawler.name?.toLowerCase());

  const powerLevel = answers.powerLevel || 9;
  const coins = answers.coins || 2000;
  const hasHypercharge = answers.hasHypercharge || false;
  const mode = answers.gameMode || "Ranked";

  // Select Gadget & Star Power strictly from brawler's own data
  const selectedGadget = matchingBuild?.gadget || (brawler.gadgets?.[0]?.name || `${brawler.name} Gadget`);
  const selectedStarPower = matchingBuild?.starPower || (brawler.starPowers?.[0]?.name || `${brawler.name} Star Power`);
  const altGadget = brawler.gadgets?.[1]?.name || selectedGadget;
  const altStarPower = brawler.starPowers?.[1]?.name || selectedStarPower;

  const gadgetTip = brawler.gadgets?.find(g => g.name === selectedGadget)?.tip || `Provides high situational tactical value in ${mode}.`;
  const starPowerTip = brawler.starPowers?.find(sp => sp.name === selectedStarPower)?.tip || `Maximizes ${brawler.name}'s win rate in competitive matches.`;

  let priorityActions = [];
  let detailedRationale = [];

  // Evaluate Power Level vs Budget
  if (powerLevel < 11) {
    if (coins >= 2800) {
      priorityActions.push(`Upgrade ${brawler.name} to Power Level 11 immediately`);
      detailedRationale.push(`**Upgrade Priority**: With ${coins} Coins, spending 2,800 Coins to reach Power Level 11 unlocks the second Gear slot and maximum base stat multipliers for ${brawler.name}.`);
    } else {
      priorityActions.push(`Purchase ${selectedGadget} (1,000 Coins) first`);
      detailedRationale.push(`**Budget Strategy**: With a limited budget of ${coins} Coins, unlocking ${selectedGadget} grants immediate active tactical impact per coin spent.`);
    }
  } else {
    priorityActions.push(`Equip ${selectedGadget} & ${selectedStarPower}`);
  }

  detailedRationale.push(`**Gadget Selection (${selectedGadget})**: ${gadgetTip}`);
  detailedRationale.push(`**Star Power Selection (${selectedStarPower})**: ${starPowerTip}`);

  const hyperchargeName = brawler.hypercharge?.name || `${brawler.name} Hypercharge`;
  if (!hasHypercharge && coins >= 5000) {
    priorityActions.push(`Unlock Hypercharge (${hyperchargeName}) for 5,000 Coins`);
    detailedRationale.push(`**Hypercharge Priority**: ${hyperchargeName} grants an essential stat boost during clutches in ${mode}.`);
  } else if (hasHypercharge) {
    detailedRationale.push(`**Hypercharge Synergies**: You own ${hyperchargeName}. Save your Hypercharge activation for objective pushes in ${mode}.`);
  }

  return {
    isGeminiGenerated: false,
    recommendedGadget: selectedGadget,
    recommendedStarPower: selectedStarPower,
    recommendedGear1: matchingBuild?.gear1 || "Damage Gear",
    recommendedGear2: matchingBuild?.gear2 || "Shield Gear",
    hyperchargeRecommendation: hyperchargeName,
    upgradePriority: priorityActions,
    whyRecommended: detailedRationale,
    metaVerdict: `${brawler.name} is currently a strong S-Tier pick in the ${mode} meta. Following this setup optimizes your win rate.`,
    alternativeBuild: {
      gadget: altGadget,
      starPower: altStarPower,
      explanation: `Alternative loadout using ${altGadget} and ${altStarPower} for different matchup requirements.`
    }
  };
}

// Process AI Coach Query
export function processAiCoachQuery(userPrompt) {
  const q = userPrompt.toLowerCase();

  let targetBrawler = getBrawlers().find(b => q.includes(b.name.toLowerCase()) || q.includes(b.id)) || getBrawlers()[0];

  if (q.includes("worth upgrading") || q.includes("upgrade")) {
    return {
      type: "upgrade_analysis",
      brawler: targetBrawler,
      response: `Yes! ${targetBrawler.name} is currently ranked high in the meta. Upgrading ${targetBrawler.name} yields extreme value for Ranked and Trophy pushing due to strong base stats and versatile hypercharge synergy.`,
      followUpNeeded: true
    };
  }

  if (q.includes("build") || q.includes("gadget") || q.includes("star power")) {
    return {
      type: "build_query",
      brawler: targetBrawler,
      response: `I can build the perfect personalized configuration for your ${targetBrawler.name}! Let's check your current coin budget and account level to tailor the optimal build.`,
      followUpNeeded: true
    };
  }

  if (q.includes("counter")) {
    return {
      type: "counter_advice",
      brawler: targetBrawler,
      response: `To effectively counter ${targetBrawler.name}, keep a distance buffer and pick hard CC or shotgun brawlers who can interrupt their attacks.`,
      followUpNeeded: false
    };
  }

  return {
    type: "general",
    brawler: targetBrawler,
    response: `Hello teammate! I'm your AI Brawl Coach powered by Google Gemini. Ask me for personalized build recommendations, counter tactics, or map picks for any brawler!`,
    followUpNeeded: false
  };
}
