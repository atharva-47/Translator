const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require('./american-to-british-titles.js');
const britishOnly = require('./british-only.js');

class Translator {
  americanToBritish(text) {
    // Build reverse maps
    const britishToAmericanSpelling = Object.fromEntries(
      Object.entries(americanToBritishSpelling).map(([k, v]) => [v, k])
    );
    const britishToAmericanTitles = Object.fromEntries(
      Object.entries(americanToBritishTitles).map(([k, v]) => [v, k])
    );

    let result = text;
    const highlights = [];

    // Handle titles (e.g. Dr. -> Dr)
    for (const [american, british] of Object.entries(americanToBritishTitles)) {
      const regex = new RegExp(`\\b${this.escapeRegex(american)}`, 'gi');
      result = result.replace(regex, (match) => {
        const replacement = british.charAt(0).toUpperCase() + british.slice(1);
        highlights.push(replacement);
        return `<span class="highlight">${replacement}</span>`;
      });
    }

    // Handle american-only words
    for (const [american, british] of Object.entries(americanOnly)) {
      const regex = new RegExp(`\\b${this.escapeRegex(american)}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        highlights.push(british);
        return `<span class="highlight">${british}</span>`;
      });
    }

    // Handle american-to-british spelling
    for (const [american, british] of Object.entries(americanToBritishSpelling)) {
      const regex = new RegExp(`\\b${this.escapeRegex(american)}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        highlights.push(british);
        return `<span class="highlight">${british}</span>`;
      });
    }

    // Handle time format: 10:30 -> 10.30
    result = result.replace(/\b(\d{1,2}):(\d{2})\b/g, (match, h, m) => {
      const replacement = `${h}.${m}`;
      highlights.push(replacement);
      return `<span class="highlight">${replacement}</span>`;
    });

    if (result === text) return { text, translation: 'Everything looks good to me!' };
    return { text, translation: result };
  }

  britishToAmerican(text) {
    let result = text;

    // Handle titles (e.g. Dr -> Dr.)
    for (const [american, british] of Object.entries(americanToBritishTitles)) {
      const regex = new RegExp(`\\b${this.escapeRegex(british)}(?=\\s[A-Z])`, 'gi');
      result = result.replace(regex, (match) => {
        const replacement = american.charAt(0).toUpperCase() + american.slice(1);
        return `<span class="highlight">${replacement}</span>`;
      });
    }

    // Handle british-only words
    for (const [british, american] of Object.entries(britishOnly)) {
      const regex = new RegExp(`\\b${this.escapeRegex(british)}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        return `<span class="highlight">${american}</span>`;
      });
    }

    // Handle british spelling -> american
    for (const [american, british] of Object.entries(americanToBritishSpelling)) {
      const regex = new RegExp(`\\b${this.escapeRegex(british)}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        return `<span class="highlight">${american}</span>`;
      });
    }

    // Handle time format: 10.30 -> 10:30
    result = result.replace(/\b(\d{1,2})\.(\d{2})\b/g, (match, h, m) => {
      const replacement = `${h}:${m}`;
      return `<span class="highlight">${replacement}</span>`;
    });

    if (result === text) return { text, translation: 'Everything looks good to me!' };
    return { text, translation: result };
  }

  escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

module.exports = Translator;