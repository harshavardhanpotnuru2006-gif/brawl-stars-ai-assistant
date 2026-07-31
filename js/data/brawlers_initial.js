// Initial Fallback Brawler Data

export const BRAWLERS = [
  {
    id: "kenji",
    name: "Kenji",
    title: "The Samurai Sushi Chef",
    rarity: "Legendary",
    rarityColor: "var(--rarity-legendary)",
    class: "Assassin",
    avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%237B4DFF'/><text x='50' y='65' font-size='55' text-anchor='middle'>⚔️</text></svg>",
    icon: "⚔️",
    health: "6400 (Power 11)",
    attack: {
      name: "Slash & Dash",
      damage: "2 x 1500 (Slash) / 2000 (Dash)",
      range: "Short / Medium",
      reloadSpeed: "Fast"
    },
    super: {
      name: "Hosomaki Slice",
      damage: "4 x 1800",
      description: "Kenji dashes forward in a target direction and unleashes a deadly cross-slice pattern, dealing massive damage and becoming temporarily invulnerable during the slash motion."
    },
    trait: "Life Steal: Restores 35% of damage dealt back as Health.",
    hypercharge: {
      name: "Master's Omakase",
      description: "Super slash area is expanded by 40% and grants a 25% Speed Boost and 25% Shield during execution.",
      statBoost: "Speed +25%, Damage +25%, Shield +15%"
    },
    gadgets: [
      {
        id: "dashi-dash",
        name: "Dashi Dash",
        description: "Kenji instantly dashes 4 tiles forward, granting 30% movement speed for 3 seconds.",
        tip: "Best for closing distance on squishy marksmen like Piper or Brock."
      },
      {
        id: "wasabi-shield",
        name: "Wasabi Shield",
        description: "Instantly gain a shield equal to 75% of damage taken over the last 2 seconds for 4 seconds.",
        tip: "Top choice in Ranked mode against high burst assassins and shotguns."
      }
    ],
    starPowers: [
      {
        id: "nigiri-nemesis",
        name: "Nigiri Nemesis",
        description: "Reduces damage taken by 60% for 1.5 seconds after landing a Slash attack.",
        tip: "Essential for aggressive close-range duels."
      },
      {
        id: "sashimi-sprint",
        name: "Sashimi Sprint",
        description: "Life Steal efficiency increases to 50% when Kenji is below 40% maximum health.",
        tip: "Great clutch survival power for Brawl Ball and Gem Grab."
      }
    ],
    gears: [
      { name: "Damage Gear", type: "Super Rare", description: "Deals 15% extra damage when below 50% health." },
      { name: "Shield Gear", type: "Super Rare", description: "Gain 900 extra health as a consumable shield." },
      { name: "Gadget Charge Gear", type: "Epic", description: "Gain +1 extra gadget charge per match." }
    ],
    bestBuild: {
      name: "Ranked Competitive S-Tier Build",
      gadget: "Wasabi Shield",
      starPower: "Nigiri Nemesis",
      gear1: "Damage Gear",
      gear2: "Shield Gear",
      hypercharge: "Master's Omakase",
      recommendedModes: ["Ranked (Brawl Ball)", "Gem Grab", "Hot Zone"],
      difficulty: "Hard",
      explanation: "This build maximizes Kenji's survival in high-level Ranked duels. Wasabi Shield negated burst damage, while Nigiri Nemesis provides 60% damage reduction following slashes, giving him unmatched brawling durability."
    },
    bestMaps: ["Backyard Bowl", "Dueling Beetles", "Double Swoosh", "Minecart Madness"],
    bestModes: ["Brawl Ball", "Gem Grab", "Hot Zone"],
    bestTeammates: ["Poco", "Byron", "Gene", "Max"],
    counters: ["Frank", "Piper", "Dynamike", "Tick", "Mortis"],
    counterBy: ["Shelly", "Bull", "Otis", "Surge", "Chester"],
    strengths: [
      "Built-in 35% Life Steal trait keeps him healthy in teamfights",
      "Immunity frames during Super cast allow dodging lethal attacks",
      "High mobility with alternating slash and dash attack pattern"
    ],
    weaknesses: [
      "Vulnerable to hard crowd control (stuns, mutes, silences)",
      "High skill floor requiring precise attack alternation timing",
      "Struggles against heavy burst shotguns if caught out of dash"
    ],
    beginnerTips: [
      "Alternate your attacks to make full use of the dash movement.",
      "Save your Super for dodging deadly enemy abilities like Frank's Super.",
      "Use Wasabi Shield right after taking a big hit to gain maximum shield bonus."
    ],
    advancedTips: [
      "Cancel your slash recovery animation with Dashi Dash for instantaneous 3-hit combo burst.",
      "In Ranked drafts, pick Kenji as a counter to low-mobility throwers and range brawlers."
    ],
    balanceChanges: [
      { date: "July 2026", change: "Base health increased from 6200 to 6400." },
      { date: "June 2026", change: "Life Steal trait increased from 30% to 35%." }
    ]
  },
  {
    id: "colt",
    name: "Colt",
    title: "The Sharpshooter Marshal",
    rarity: "Starting",
    rarityColor: "var(--rarity-starting)",
    class: "Marksman",
    avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%233B82F6'/><text x='50' y='65' font-size='55' text-anchor='middle'>🔫</text></svg>",
    icon: "🔫",
    health: "5600 (Power 11)",
    attack: {
      name: "Six-Shooters",
      damage: "6 x 720",
      range: "Long",
      reloadSpeed: "Normal"
    },
    super: {
      name: "Bullet Storm",
      damage: "12 x 640",
      description: "Colt fires an extra long barrage of bullets that shred cover, walls, and enemies."
    },
    trait: "None",
    hypercharge: {
      name: "Dual Wield",
      description: "Super stream is 120% wider and destroys all obstacle walls in its path.",
      statBoost: "Speed +26%, Damage +25%, Shield +15%"
    },
    gadgets: [
      { id: "silver-bullet", name: "Silver Bullet", description: "Next attack fires a armor-piercing shot that deals 2x damage and breaks walls.", tip: "Crucial for opening map sightlines in Heist and Brawl Ball." },
      { id: "speedloader", name: "Speedloader", description: "Instantly reloads 2 ammo bars.", tip: "Great for sustained DPS against Heist safes." }
    ],
    starPowers: [
      { id: "slick-boots", name: "Slick Boots", description: "Colt's movement speed is increased by 13%.", tip: "Allows easier strafing and projectile tracking." },
      { id: "magnum-special", name: "Magnum Special", description: "Attack range and bullet speed are increased by 11%.", tip: "Top pick for open sightline maps like Shooting Star." }
    ],
    gears: [
      { name: "Reload Speed Gear", type: "Epic", description: "15% faster reload speed." },
      { name: "Damage Gear", type: "Super Rare", description: "+15% damage under 50% health." }
    ],
    bestBuild: {
      name: "Heist Safe Shredder Build",
      gadget: "Silver Bullet",
      starPower: "Slick Boots",
      gear1: "Reload Speed Gear",
      gear2: "Damage Gear",
      hypercharge: "Dual Wield",
      recommendedModes: ["Heist", "Bounty", "Knockout"],
      difficulty: "Medium",
      explanation: "Silver Bullet lets Colt open up choked maps early, while Slick Boots and Reload Speed Gear give him supreme strafing mobility and continuous DPS."
    },
    bestMaps: ["Safe Zone", "Bridge Too Far", "Shooting Star", "Goldarm Gulch"],
    bestModes: ["Heist", "Bounty", "Brawl Ball"],
    bestTeammates: ["Brock", "Piper", "Max", "Rico"],
    counters: ["Frank", "El Primo", "Bull", "Pam", "8-Bit"],
    counterBy: ["Piper", "Nani", "Mortis", "Edgar", "Leon"],
    strengths: ["Highest raw DPS potential in game", "Wall-breaking capability", "Insane Heist safe burst damage"],
    weaknesses: ["Requires high aiming accuracy", "Low health pool", "Linear attack easily dodged by fast targets"],
    beginnerTips: ["Lead your shots by moving in the direction your target is walking.", "Use Silver Bullet to break key defensive walls early."],
    advancedTips: ["Strafe in sync with your target to hit all 6 bullets of your main attack volley."],
    balanceChanges: [{ date: "May 2026", change: "Reload Gear efficiency increased from 10% to 15%." }]
  },
  {
    id: "shelly",
    name: "Shelly",
    title: "The Shotgun Champion",
    rarity: "Starting",
    rarityColor: "var(--rarity-starting)",
    class: "Damage Dealer",
    avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%2322C55E'/><text x='50' y='65' font-size='55' text-anchor='middle'>💥</text></svg>",
    icon: "💥",
    health: "7400 (Power 11)",
    attack: {
      name: "Buckshot",
      damage: "5 x 600",
      range: "Medium",
      reloadSpeed: "Fast"
    },
    super: {
      name: "Super Shell",
      damage: "9 x 640",
      description: "Obliterates enemies and cover with knockback and slow."
    },
    trait: "Super Charge on Hit",
    hypercharge: {
      name: "Double Barrel",
      description: "Super Shell spread is 33% larger and hits 50% harder.",
      statBoost: "Speed +25%, Damage +25%, Shield +15%"
    },
    gadgets: [
      { id: "fast-forward", name: "Fast Forward", description: "Dashes forward 3.5 tiles instantly.", tip: "Surprise enemies to close into point-blank range." },
      { id: "clay-pigeons", name: "Clay Pigeons", description: "Next attack has narrow spread and longer range for 5 sec.", tip: "S-tier gadget to pick off distant foes." }
    ],
    starPowers: [
      { id: "shell-shock", name: "Shell Shock", description: "Super Shell slows enemies for 4.5 seconds.", tip: "Combos seamlessly into guaranteed follow-up kills." },
      { id: "band-aid", name: "Band-Aid", description: "Heals 2000 health when falling below 40% hp.", tip: "Essential for bush-heavy Showdown maps." }
    ],
    gears: [
      { name: "Speed Gear", type: "Super Rare", description: "+15% speed in bushes." },
      { name: "Damage Gear", type: "Super Rare", description: "+15% damage under 50% hp." }
    ],
    bestBuild: {
      name: "Ranked Anti-Tank Counter Build",
      gadget: "Clay Pigeons",
      starPower: "Shell Shock",
      gear1: "Speed Gear",
      gear2: "Damage Gear",
      hypercharge: "Double Barrel",
      recommendedModes: ["Brawl Ball", "Solo Showdown", "Hot Zone"],
      difficulty: "Easy",
      explanation: "Clay Pigeons removes Shelly's range weakness while Shell Shock guarantees team-wiping Super chains against tanks like Frank, Mortis, and Kenji."
    },
    bestMaps: ["Feast or Famine", "Super Beach", "Sneaky Fields", "Rockwall Brawl"],
    bestModes: ["Brawl Ball", "Showdown", "Hot Zone"],
    bestTeammates: ["Gene", "Tara", "Speed Brawlers"],
    counters: ["Frank", "Mortis", "Edgar", "Kenji", "El Primo"],
    counterBy: ["Piper", "Crow", "Bea", "Spike"],
    strengths: ["Ultimate tank hard-counter", "Infinite Super chain potential at close range", "Versatile with Clay Pigeons"],
    weaknesses: ["Outranged on open maps", "Predictable pathing without dash"],
    beginnerTips: ["Save Super until an assassin or tank gets close to chain multiple Supers back to back."],
    advancedTips: ["Activate Clay Pigeons right before peaking from bushes for surprise long-range burst."],
    balanceChanges: [{ date: "April 2026", change: "Clay Pigeons duration increased to 5 seconds." }]
  }
];
