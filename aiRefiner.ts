// Ultra-creative clientside text stylist mimicking advanced LLM personas
// Specialized for Frenchy design system and moody microblogging vocabularies

export type AIPersona = 'cybertech' | 'minimalist' | 'parisdusk' | 'creatorhype';

interface PersonaPreset {
  emoji: string;
  name: string;
  desc: string;
}

export const AI_PERSONAS: Record<AIPersona, PersonaPreset> = {
  cybertech: {
    emoji: '🤖',
    name: 'Cyber-Tech',
    desc: 'Dense, technical, sharp vocabulary, with code accents & terminal spikes'
  },
  minimalist: {
    emoji: '📐',
    name: 'Minimalist',
    desc: 'Compact, focused structural grammar, maximises breathing space & clarity'
  },
  parisdusk: {
    emoji: '🏙️',
    name: 'Paris Dusk',
    desc: 'Atmospheric, poetic, moody reflections on midnight streets, glass & coffee'
  },
  creatorhype: {
    emoji: '🔥',
    name: 'Dynamic Spark',
    desc: 'Engaging, fast, action-oriented lines to capture viewer momentum'
  }
};

const VOCAB_SYNONYMS: Record<string, string[]> = {
  app: ['micro-architecture', 'interface frame', 'tactile canvas', 'digital engine'],
  fast: ['snappy', 'instantaneous', 'sub-millisecond', 'snappy like liquid mercury', 'latency-free'],
  slow: ['legacy pacing', 'sluggish loop', 'unbuffered state'],
  beautiful: ['pristine', 'aestheticly calibrated', 'exquisitely balanced', 'high-contrast masterclass'],
  design: ['architectural layout', 'visual structure', 'design ops', 'system spacing', 'grid density'],
  code: ['logic blocks', 'syntactical branches', 'source lines', 'state synchronization'],
  screen: ['holographic view', 'slate canvas', 'device display panel'],
  street: ['rain-slicked alleys', 'cobblestone paths', 'Parisian avenues', 'pavement reflections'],
  london: ['London fog', 'the Shard tower outline', 'drizzle over the Thames'],
  paris: ['the Seine outline', 'Parisian dusk', 'midnight cafes', 'Haussmann silhouettes'],
  weather: ['rain-slicked mood', 'neon mist', 'damp atmospheric gloom'],
  good: ['exceptional', 'impeccably refined', 'masterful', 'perfectly green'],
  bad: ['uncalibrated', 'bloated', 'sub-optimal', 'stale'],
  like: ['revere', 'resonate with', 'absorb', 'anchor'],
  people: ['fellow developers', 'visual architects', 'digital designers', 'the community']
};

function searchAndReplaceSynonyms(words: string[]): string[] {
  return words.map(word => {
    const clean = word.toLowerCase().replace(/[.,#!$%\^&\*;:{}=\-_`~()]/g, "");
    if (VOCAB_SYNONYMS[clean]) {
      const list = VOCAB_SYNONYMS[clean];
      const selected = list[Math.floor(Math.random() * list.length)];
      // Keep casing if original was Capitalized
      if (word[0] === word[0].toUpperCase()) {
        return selected[0].toUpperCase() + selected.slice(1);
      }
      return selected;
    }
    return word;
  });
}

export function refineText(text: string, persona: AIPersona): string {
  const trimmed = text.trim();
  if (!trimmed) return 'Enter draft text above first! ✨';

  // Split content words
  const words = trimmed.split(' ');
  const replacedWithSynonyms = searchAndReplaceSynonyms(words).join(' ');

  switch (persona) {
    case 'cybertech': {
      const templates = [
        `[Sync Active] Just compiled the latest iteration. ${replacedWithSynonyms}. Optimizing the render loops to standard 0.04ms boundaries. Snappy. #DesignOps #RustCompiled #Web3`,
        `Latest build feedback loop is live: ${replacedWithSynonyms}. Spacing system calibrated at exactly 120% density. Absolute control. ⚡`,
        `Analyzing information pipelines. ${replacedWithSynonyms}. Snappier transitions and pure #JetBrainsMono diagnostics feel correct.`,
        `Deploying the virtual frame. ${replacedWithSynonyms}. Structural borders rendering perfectly on #080616 canvas background.`
      ];
      return templates[Math.floor(Math.random() * templates.length)].substring(0, 280);
    }
    case 'minimalist': {
      // Remove bloated words, shorten significantly
      let essence = replacedWithSynonyms
        .replace(/(extremely|really|very|actually|basically|honestly|just|so|literally|kind of)/gi, '')
        .trim();
      
      // Make sentences shorter, separate with single spaces
      const sentences = essence.split(/[.!?]+/).filter(Boolean);
      const shortSentences = sentences.map(s => s.trim()).slice(0, 2);
      
      const templates = [
        `${shortSentences.join('. ')}. Spacing is structure. Minimalism is precision. 📐`,
        `${shortSentences.join('. ')}. Deep content, sparse paint. #DesignSystem`,
        `Visual restraint pays dividends. ${shortSentences.join('. ')}. Checked contrast values. Pristine.`
      ];
      return templates[Math.floor(Math.random() * templates.length)].substring(0, 280);
    }
    case 'parisdusk': {
      const templates = [
        `Parisian drizzle hitting the window. ${replacedWithSynonyms}. Midnights here taste like black coffee, deep violet slate, and typography. 🏙️`,
        `Reflections on wet cobblestones. ${replacedWithSynonyms}. Looking at the beautiful Seine inkiness while designing the future of micro-interactions.`,
        `There is a certain mood at 3:00 AM here. ${replacedWithSynonyms}. The design system tokens breathing amidst the neon shadows. Atmospheric.`,
        `Cozy and moody. Coffee steam rising, ${replacedWithSynonyms}. The canvas base #141122 mimicking the Haussmann slate roofs under Paris dusk.`
      ];
      return templates[Math.floor(Math.random() * templates.length)].substring(0, 280);
    }
    case 'creatorhype': {
      const templates = [
        `BOOM! 💥 Just pushed this live: ${replacedWithSynonyms}. The performance gains are absolutely colossal. Resonate with this? Drop your thoughts below! 👇`,
        `Visual feedback loops must be Snappy! 🚀 ${replacedWithSynonyms}. It's high time we ditch slow bloated layers and elevate our craft. Let's build!`,
        `Next-generation micro-feed is coming together! 🔥 ${replacedWithSynonyms}. The feedback loop from fellow designers is already going off. Let's keep refining! #WebDev #BuildInPublic`
      ];
      return templates[Math.floor(Math.random() * templates.length)].substring(0, 280);
    }
    default:
      return trimmed;
  }
}
