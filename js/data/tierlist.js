// Meta Tier List Data Source for Brawl Stars AI Assistant

export const TIER_LIST = {
  lastUpdated: "July 2026 Season",
  metaSummary: "The current meta is dominated by versatile hypercharge assassins like Kenji and high-durability tanks like Frank, balanced by anti-tank snipers and crowd control specialists.",
  tiers: [
    {
      tier: "S+",
      label: "Meta Defining",
      color: "#FF2A6D",
      brawlers: [
        { id: "kenji", name: "Kenji", class: "Assassin", mode: "All Modes", reason: "Life Steal trait & invulnerable Super make him unstoppable in Ranked." },
        { id: "frank", name: "Frank", class: "Tank", mode: "Brawl Ball / Hot Zone", reason: "Fast attack scaling at low HP + 360 Hypercharge Stun." }
      ]
    },
    {
      tier: "S",
      label: "Strong Competitive Picks",
      color: "#7B4DFF",
      brawlers: [
        { id: "surge", name: "Surge", class: "Damage Dealer", mode: "Brawl Ball", reason: "Best counter-pick to hypercharge tanks and assassins." },
        { id: "piper", name: "Piper", class: "Marksman", mode: "Bounty / Knockout", reason: "Auto-Aimer self-peel and insane max-range damage." },
        { id: "colt", name: "Colt", class: "Marksman", mode: "Heist / Bounty", reason: "Unmatched DPS & wall-shredding capability." }
      ]
    },
    {
      tier: "A",
      label: "Solid Meta Staples",
      color: "#3B82F6",
      brawlers: [
        { id: "shelly", name: "Shelly", class: "Damage Dealer", mode: "Brawl Ball / Showdown", reason: "Reliable tank counter with Clay Pigeons versatility." }
      ]
    },
    {
      tier: "B",
      label: "Situational / Map Dependent",
      color: "#22C55E",
      brawlers: [
        { id: "spike", name: "Spike", class: "Damage Dealer", mode: "Gem Grab", reason: "Curveball provides consistent poke damage." },
        { id: "leon", name: "Leon", class: "Assassin", mode: "Bounty", reason: "Invisibility hypercharge pick-off potential." }
      ]
    }
  ]
};
