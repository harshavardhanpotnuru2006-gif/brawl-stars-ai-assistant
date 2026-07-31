// Dynamic Brawler Data Store for Brawl Stars AI Assistant

import { BRAWLERS as INITIAL_BRAWLERS } from './brawlers_initial.js';

let currentBrawlers = [...INITIAL_BRAWLERS];

export function getBrawlers() {
  return currentBrawlers;
}

export function setBrawlers(newBrawlers) {
  if (Array.isArray(newBrawlers) && newBrawlers.length > 0) {
    // Merge new API brawlers with any rich local overrides (like Kenji detailed specs)
    const map = new Map();
    INITIAL_BRAWLERS.forEach(b => map.set(b.id.toLowerCase(), b));
    
    newBrawlers.forEach(b => {
      const existing = map.get(b.id.toLowerCase());
      if (existing) {
        map.set(b.id.toLowerCase(), { ...b, ...existing, avatar: b.avatar || existing.avatar });
      } else {
        map.set(b.id.toLowerCase(), b);
      }
    });

    currentBrawlers = Array.from(map.values());
  }
}

export function getBrawlerById(id) {
  if (!id) return currentBrawlers[0];
  const target = String(id).toLowerCase();
  return currentBrawlers.find(b => b.id.toLowerCase() === target || String(b.apiId) === target) || currentBrawlers[0];
}
