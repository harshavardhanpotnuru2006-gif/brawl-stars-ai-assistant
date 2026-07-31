// Counter Guides Data Source for Brawl Stars AI Assistant

export const COUNTER_GUIDES = [
  {
    id: "counter-kenji",
    targetBrawler: "Kenji",
    overview: "Kenji relies on close-range slash dashes and life-steal survival. To counter Kenji, use high-burst anti-assassins, hard CC, or shotguns.",
    bestCounters: [
      { name: "Shelly", reason: "Super Shell knockback and point-blank burst destroys Kenji instantly." },
      { name: "Surge", reason: "Super jump dodges Kenji's Hosomaki Slice while pushing him back into damage range." },
      { name: "Otis", reason: "Silence completely disables Kenji's attacks and Life Steal capabilities." },
      { name: "Chester", reason: "Random high burst supers interrupt Kenji's attack patterns." }
    ],
    weakCounters: [
      { name: "Frank", reason: "Kenji can life-steal off Frank's huge HP pool and dodge hammer slams." },
      { name: "Piper", reason: "Kenji can easily close distance using Dashi Dash." }
    ],
    positioningTips: [
      "Keep a 5-tile radius buffer so Kenji cannot initiate with a dash hit.",
      "Bait out his Wasabi Shield before unleashing big damage abilities.",
      "Fight him in open terrain where his slash dashes cannot clip around corner walls."
    ],
    teamCompAdvice: [
      "Pair a heavy anti-tank (Shelly or Surge) with a hard CC support like Otis or Gene.",
      "Avoid running 3 squishy marksmen into a Kenji draft pick."
    ],
    recommendedBuilds: [
      { brawler: "Shelly", buildTitle: "Anti-Tank Sniper Hybrid", gadget: "Clay Pigeons" },
      { brawler: "Surge", buildTitle: "Ranked Draft Dominator", gadget: "Power Shield" }
    ]
  },
  {
    id: "counter-mortis",
    targetBrawler: "Mortis",
    overview: "Mortis dashes in for quick assassin wipes. Counter him by utilizing defensive knockbacks and point-blank burst.",
    bestCounters: [
      { name: "Shelly", reason: "Point blank shotgun blast kills Mortis in 2 shots." },
      { name: "Piper (with Auto-Aimer)", reason: "Auto-Aimer gadget knocks Mortis away right as he finishes dashing." },
      { name: "Surge", reason: "Knockback Super prevents Mortis from completing dash chains." }
    ],
    weakCounters: [
      { name: "Dynamike", reason: "Mortis easily dodges thrower dynamite sticks." },
      { name: "Tick", reason: "Mortis uses Tick as a free Super charge battery." }
    ],
    positioningTips: [
      "Group tightly near shotgun teammates so Mortis cannot isolate squishy snipers.",
      "Keep track of Mortis's ammo count—attack aggressively when he spends dashes."
    ],
    teamCompAdvice: [
      "Always include at least 1 brawler with hard crowd control or knockback gadget."
    ],
    recommendedBuilds: [
      { brawler: "Piper", buildTitle: "Universal Pro Sniper", gadget: "Auto-Aimer" }
    ]
  },
  {
    id: "counter-frank",
    targetBrawler: "Frank",
    overview: "Frank possesses immense health but has a delay before hitting attacks. Interrupt his animations or deal percentage damage.",
    bestCounters: [
      { name: "Colette", reason: "Deals percentage-based health damage that shreds Frank's 14,000 HP pool." },
      { name: "Shelly", reason: "Super Shell interrupts Frank's hammer slam animation." },
      { name: "Gale", reason: "Twister gadget and Super tornado keep Frank from reaching objective zones." }
    ],
    weakCounters: [
      { name: "Mortis", reason: "Mortis cannot output enough DPS to take down Frank." },
      { name: "Edgar", reason: "Frank's low HP rapid swing speed destroys Edgar at close range." }
    ],
    positioningTips: [
      "Never stack together when Frank has Super charged to avoid multi-target 360 stuns.",
      "Kite Frank backward while firing continuous long-range projectiles."
    ],
    teamCompAdvice: [
      "Combine a tank-shredder (Colette) with high mobility squishies."
    ],
    recommendedBuilds: [
      { brawler: "Shelly", buildTitle: "Anti-Tank Sniper Hybrid", gadget: "Clay Pigeons" }
    ]
  }
];
