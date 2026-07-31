// Dedicated Service for Google Gemini API Recommendations

import { getGeminiConfig } from '../config/geminiConfig.js';

export async function fetchGeminiRecommendation(brawler, answers) {
  const config = await getGeminiConfig();
  if (!config || !config.apiKey) {
    throw new Error("Gemini API Key is missing or unconfigured.");
  }

  const gadgetList = (brawler.gadgets || []).map(g => `"${g.name}" (${g.description})`).join(', ');
  const starPowerList = (brawler.starPowers || []).map(sp => `"${sp.name}" (${sp.description})`).join(', ');
  const gearList = (brawler.gears || []).map(g => g.name).join(', ');
  const hyperchargeName = (brawler.hypercharge && brawler.hypercharge.name) ? brawler.hypercharge.name : "None";

  const promptText = `
System Instruction:
You are an elite competitive Brawl Stars AI Coach.
You are tasked with generating a personalized build and upgrade plan for the Brawler "${brawler.name}".

STRICT DATA BOUNDARY & ZERO-HALLUCINATION RULES:
1. You MUST ONLY select a Gadget from this exact list for ${brawler.name}: [${brawler.gadgets.map(g => g.name).join(', ')}].
2. You MUST ONLY select a Star Power from this exact list for ${brawler.name}: [${brawler.starPowers.map(sp => sp.name).join(', ')}].
3. The Hypercharge name MUST be "${hyperchargeName}".
4. DO NOT mention or recommend any Gadget, Star Power, or ability from ANY OTHER Brawler under any circumstances.
5. Base your recommendations on the user's account diagnostic data provided below.

USER ACCOUNT DIAGNOSTICS:
- Brawler: ${brawler.name} (${brawler.rarity} ${brawler.class})
- Current Power Level: ${answers.powerLevel || 9}
- Coin Budget: ${answers.coins || 2000} Coins
- Power Points Available: ${answers.powerPoints || 1000}
- Has Hypercharge Unlocked: ${answers.hasHypercharge ? "Yes" : "No"}
- Primary Game Mode: ${answers.gameMode || "Ranked"}

OFFICIAL ${brawler.name.toUpperCase()} ABILITY DATA:
- Gadgets Available: ${gadgetList}
- Star Powers Available: ${starPowerList}
- Gears Available: ${gearList}
- Hypercharge: ${hyperchargeName} (${brawler.hypercharge ? brawler.hypercharge.description : 'N/A'})

Respond with ONLY valid, raw JSON matching this schema (do not wrap in markdown quotes):
{
  "recommendedGadget": "Exact Gadget Name from list",
  "recommendedStarPower": "Exact Star Power Name from list",
  "recommendedGear1": "Gear 1 Name",
  "recommendedGear2": "Gear 2 Name",
  "hyperchargeRecommendation": "${hyperchargeName}",
  "upgradePriority": [
    "Priority step 1 based on coin budget and power level",
    "Priority step 2"
  ],
  "bestGameModes": ["Mode 1", "Mode 2"],
  "whyRecommended": [
    "Detailed rationale point 1 incorporating user coins (${answers.coins}) and game mode (${answers.gameMode})",
    "Detailed rationale point 2 for gadget selection",
    "Detailed rationale point 3 for star power selection"
  ],
  "metaVerdict": "Current meta standing of ${brawler.name} in ${answers.gameMode}",
  "alternativeBuild": {
    "gadget": "Alternative Gadget Name from list",
    "starPower": "Alternative Star Power Name from list",
    "explanation": "Why this alternative build works"
  }
}
`;

  // Model hierarchy to attempt
  const modelsToTry = [
    config.model || 'gemini-2.5-flash',
    'gemini-2.0-flash',
    'gemini-flash-latest'
  ];

  let lastError = null;

  for (const modelName of modelsToTry) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${config.apiKey}`;
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 9000); // 9 sec timeout

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }]
        })
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(`Gemini API Error (${response.status}): ${errJson.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        throw new Error("Empty candidate output from Gemini API");
      }

      // Clean raw text if markdown fence exists
      let cleanJson = rawText.trim();
      if (cleanJson.startsWith("```json")) {
        cleanJson = cleanJson.replace(/^```json/, '').replace(/```$/, '').trim();
      } else if (cleanJson.startsWith("```")) {
        cleanJson = cleanJson.replace(/^```/, '').replace(/```$/, '').trim();
      }

      const parsed = JSON.parse(cleanJson);
      parsed.isGeminiGenerated = true;
      return parsed;
    } catch (err) {
      console.warn(`Gemini model ${modelName} request failed:`, err);
      lastError = err;
    }
  }

  throw lastError || new Error("Failed to reach Google Gemini API");
}
