// Gemini API Configuration Manager

let envCache = null;

export async function getGeminiConfig() {
  if (envCache) return envCache;

  let apiKey = window.GEMINI_API_KEY || (typeof process !== 'undefined' && process.env ? process.env.GEMINI_API_KEY : null);
  let model = window.GEMINI_MODEL || "gemini-2.5-flash";

  // Attempt to load from .env file if served locally
  if (!apiKey) {
    try {
      const resp = await fetch('.env');
      if (resp.ok) {
        const text = await resp.text();
        const lines = text.split('\n');
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('GEMINI_API_KEY=')) {
            apiKey = trimmed.replace('GEMINI_API_KEY=', '').trim();
          } else if (trimmed.startsWith('GEMINI_MODEL=')) {
            model = trimmed.replace('GEMINI_MODEL=', '').trim();
          }
        }
      }
    } catch (e) {
      // Ignore fetch error
    }
  }

  // Check localStorage if user provided a key
  if (!apiKey) {
    try {
      apiKey = localStorage.getItem('GEMINI_API_KEY');
    } catch (e) {}
  }

  envCache = { apiKey, model };
  return envCache;
}
