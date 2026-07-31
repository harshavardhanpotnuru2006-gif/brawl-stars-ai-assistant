// Map Data Source for Brawl Stars AI Assistant

export const MAPS = [
  {
    id: "backyard-bowl",
    name: "Backyard Bowl",
    gameMode: "Brawl Ball",
    icon: "⚽",
    environment: "Retropolis",
    recommendedBrawlers: ["Kenji", "Surge", "Frank", "Colt", "Shelly"],
    difficultMatchups: ["Piper vs Mortis", "Frank vs Colette"],
    recommendedBuilds: [
      { brawler: "Kenji", build: "Ultimate Ranked Survivor" },
      { brawler: "Frank", build: "Unstoppable Hyper-Tank" }
    ],
    strategyTips: [
      "Destroy the mid grass early with Colt's Silver Bullet to prevent enemy assassins from sneaking up.",
      "Control the central corridor with high-HP tanks while Kenji flank-attacks squishy snipers."
    ]
  },
  {
    id: "shooting-star",
    name: "Shooting Star",
    gameMode: "Bounty",
    icon: "⭐",
    environment: "Starr Park Space",
    recommendedBrawlers: ["Piper", "Colt", "Nani", "Angelo", "Brock"],
    difficultMatchups: ["Short range tanks on this wide open map"],
    recommendedBuilds: [
      { brawler: "Piper", build: "Universal Pro Sniper" },
      { brawler: "Colt", build: "Long Range Strafe Sniper" }
    ],
    strategyTips: [
      "Avoid picking melee tanks on Shooting Star due to extreme open sightlines.",
      "Use Piper's Ambush star power in side bushes to secure 4500+ damage opening shots."
    ]
  },
  {
    id: "safe-zone",
    name: "Safe Zone",
    gameMode: "Heist",
    icon: "💰",
    environment: "Desert Canyon",
    recommendedBrawlers: ["Colt", "Brock", "Bull", "Rico", "Chuck"],
    difficultMatchups: ["Throwers without wall cover"],
    recommendedBuilds: [
      { brawler: "Colt", build: "Heist Safe Shredder" }
    ],
    strategyTips: [
      "Colt's Silver Bullet should immediately be used to open up enemy safe cover.",
      "Protect your lane until you charge Super, then commit full push to enemy safe."
    ]
  },
  {
    id: "dueling-beetles",
    name: "Dueling Beetles",
    gameMode: "Hot Zone",
    icon: "🔥",
    environment: "Insectarium",
    recommendedBrawlers: ["Frank", "Kenji", "Surge", "Poco", "Sandy"],
    difficultMatchups: ["Single target snipers struggling on crowded point"],
    recommendedBuilds: [
      { brawler: "Frank", build: "Unstoppable Hyper-Tank" },
      { brawler: "Kenji", build: "Ultimate Ranked Survivor" }
    ],
    strategyTips: [
      "Frank with Active Noise Canceling can easily hold the single central hot zone indefinitely.",
      "Kenji's Life Steal enables him to fight multiple opponents simultaneously on the point."
    ]
  },
  {
    id: "goldarm-gulch",
    name: "Goldarm Gulch",
    gameMode: "Knockout",
    icon: "🥊",
    environment: "Wild West",
    recommendedBrawlers: ["Piper", "Colt", "Belle", "Nani", "Crow"],
    difficultMatchups: ["Brawlers with low hp facing Nani or Piper combos"],
    recommendedBuilds: [
      { brawler: "Piper", build: "Universal Pro Sniper" }
    ],
    strategyTips: [
      "First knockout pick determines momentum—play patient and hold high-damage choke angles.",
      "Save gadgets for clutch end-circle encounters when fog closes in."
    ]
  }
];
