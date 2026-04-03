export type ToolCategory = "students" | "gamers";

export interface Tool {
  id: string;
  name: string;
  emoji: string;
  rating: number;
  category: string;
  description: string;
  features: string[];
  url: string;
  type: ToolCategory;
}

export const tools: Tool[] = [
  // ─── Students ──────────────────────────────────────────────────────────────
  {
    id: "grammarly",
    name: "Grammarly",
    emoji: "✍️",
    rating: 4.8,
    category: "AI Writing",
    description:
      "Grammarly's AI-powered writing assistant catches grammar mistakes, improves clarity, and suggests better word choices in real time. Perfect for essays, emails, and reports.",
    features: [
      "Real-time grammar & spell checking",
      "Tone and clarity suggestions",
      "Plagiarism detection (Premium)",
    ],
    url: "https://grammarly.com",
    type: "students",
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    emoji: "📝",
    rating: 4.7,
    category: "AI Productivity",
    description:
      "Notion AI supercharges your notes and docs with AI-generated summaries, action items, and brainstorming assistance. A second brain for every student.",
    features: [
      "AI-generated summaries & outlines",
      "Smart task list creation",
      "Built-in knowledge base",
    ],
    url: "https://notion.so",
    type: "students",
  },
  {
    id: "quizlet",
    name: "Quizlet",
    emoji: "🃏",
    rating: 4.6,
    category: "AI Study Tools",
    description:
      "Quizlet uses AI to generate adaptive flashcards and practice tests that accelerate memorisation. Study smarter for any subject, any exam.",
    features: [
      "AI-adaptive flashcard decks",
      "Practice tests & learn mode",
      "Millions of community study sets",
    ],
    url: "https://quizlet.com",
    type: "students",
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    emoji: "🤖",
    rating: 4.9,
    category: "AI Assistant",
    description:
      "ChatGPT Plus gives students access to GPT-4o for essay drafting, research help, coding assistance, and complex problem-solving with lightning-fast responses.",
    features: [
      "GPT-4o with advanced reasoning",
      "Code & math problem-solving",
      "Document & image analysis",
    ],
    url: "https://chat.openai.com",
    type: "students",
  },
  {
    id: "wolfram-alpha",
    name: "Wolfram Alpha",
    emoji: "🔬",
    rating: 4.5,
    category: "AI Computation",
    description:
      "Wolfram Alpha is the ultimate AI computation engine for STEM students — solve equations, explore data visualisations, and get step-by-step solutions instantly.",
    features: [
      "Step-by-step math solutions",
      "Scientific & data visualisation",
      "Natural language queries",
    ],
    url: "https://wolframalpha.com",
    type: "students",
  },
  {
    id: "speechify",
    name: "Speechify",
    emoji: "🔊",
    rating: 4.6,
    category: "AI Text-to-Speech",
    description:
      "Speechify converts any text — PDFs, articles, textbooks — into high-quality audio so you can study on the go and absorb content up to 3× faster.",
    features: [
      "AI voices at up to 4.5× speed",
      "OCR for printed textbooks",
      "Sync across all devices",
    ],
    url: "https://speechify.com",
    type: "students",
  },
  {
    id: "otter-ai",
    name: "Otter.ai",
    emoji: "🎙️",
    rating: 4.4,
    category: "AI Transcription",
    description:
      "Otter.ai automatically transcribes lectures and study group meetings in real time, so you never miss a detail and can review notes instantly after class.",
    features: [
      "Real-time lecture transcription",
      "AI meeting summaries",
      "Searchable transcript archive",
    ],
    url: "https://otter.ai",
    type: "students",
  },
  {
    id: "caffeine-ai",
    name: "Caffeine AI",
    emoji: "☕",
    rating: 4.8,
    category: "AI App Builder",
    description:
      "Caffeine AI lets anyone build and deploy full-stack web apps on the Internet Computer using simple chat — no coding experience needed. Perfect for students building projects.",
    features: [
      "Build apps with just a chat prompt",
      "Instant deployment on the Internet Computer",
      "Full-stack React + Motoko backend",
    ],
    url: "https://caffeine.ai",
    type: "students",
  },
  {
    id: "blackbox-ai",
    name: "Blackbox AI",
    emoji: "🖤",
    rating: 4.6,
    category: "AI Coding Assistant",
    description:
      "Blackbox AI is a powerful coding assistant that helps students write, understand, and debug code faster. It supports 20+ languages and integrates directly into your editor.",
    features: [
      "AI code generation & autocomplete",
      "Code search from 500M+ snippets",
      "Supports 20+ programming languages",
    ],
    url: "https://blackbox.ai",
    type: "students",
  },

  // ─── Gamers ─────────────────────────────────────────────────────────────────
  {
    id: "nvidia-rtx-voice",
    name: "NVIDIA RTX Voice",
    emoji: "🎮",
    rating: 4.7,
    category: "AI Noise Cancellation",
    description:
      "NVIDIA RTX Voice uses AI to strip background noise from your mic and speakers in real time, delivering crystal-clear voice chat during intense gaming sessions.",
    features: [
      "RTX Tensor Core AI processing",
      "Works with any microphone",
      "Compatible with Discord & OBS",
    ],
    url: "https://nvidia.com/rtxvoice",
    type: "gamers",
  },
  {
    id: "overwolf",
    name: "Overwolf",
    emoji: "🐺",
    rating: 4.3,
    category: "AI Gaming Overlay",
    description:
      "Overwolf delivers real-time in-game AI stats, strategy suggestions, and performance overlays for 700+ games so you can level up your gameplay instantly.",
    features: [
      "In-game stats & win predictions",
      "AI-powered build recommendations",
      "Cross-game performance tracking",
    ],
    url: "https://overwolf.com",
    type: "gamers",
  },
  {
    id: "krisp",
    name: "Krisp",
    emoji: "🎤",
    rating: 4.6,
    category: "AI Noise Cancellation",
    description:
      "Krisp's AI noise cancellation removes background noise, echo, and room reverb from both your microphone and speakers — works on any device, any app.",
    features: [
      "Bi-directional noise cancellation",
      "On-device AI processing",
      "Works with all voice apps",
    ],
    url: "https://krisp.ai",
    type: "gamers",
  },
  {
    id: "aimlabs",
    name: "Aimlabs",
    emoji: "🎯",
    rating: 4.8,
    category: "AI Aim Training",
    description:
      "Aimlabs uses AI-driven analytics to identify your aiming weaknesses and build personalised training playlists. Train smarter and climb ranked faster in any FPS.",
    features: [
      "AI-personalised aim drills",
      "Performance analytics dashboard",
      "Game-specific scenario packs",
    ],
    url: "https://aimlabs.com",
    type: "gamers",
  },
  {
    id: "voicemod",
    name: "Voicemod",
    emoji: "🎭",
    rating: 4.4,
    category: "AI Voice Changer",
    description:
      "Voicemod's real-time AI voice changer lets you transform your voice into hundreds of characters, robots, and effects — perfect for streaming and gaming fun.",
    features: [
      "1000+ real-time voice effects",
      "AI custom voice creation",
      "Soundboard & audio overlays",
    ],
    url: "https://voicemod.net",
    type: "gamers",
  },
  {
    id: "lumen5",
    name: "Lumen5",
    emoji: "🎬",
    rating: 4.3,
    category: "AI Video Creator",
    description:
      "Lumen5 uses AI to turn your gaming highlights and written content into polished video clips automatically. Grow your channel without spending hours in editing.",
    features: [
      "AI-powered video generation",
      "Auto-highlight reel creation",
      "Drag-and-drop timeline editor",
    ],
    url: "https://lumen5.com",
    type: "gamers",
  },
  {
    id: "gg-deals",
    name: "GG.deals",
    emoji: "💰",
    rating: 4.7,
    category: "AI Deal Finder",
    description:
      "GG.deals uses AI to aggregate and compare game prices across 40+ stores so you always buy at the lowest price with instant deal alerts.",
    features: [
      "Price tracking across 40+ stores",
      "AI-powered deal alerts",
      "DLC bundle comparisons",
    ],
    url: "https://gg.deals",
    type: "gamers",
  },
  {
    id: "caffeine-ai-gamers",
    name: "Caffeine AI",
    emoji: "☕",
    rating: 4.8,
    category: "AI App Builder",
    description:
      "Caffeine AI lets gamers build and launch their own web apps, fan sites, and tools on the Internet Computer with just a chat prompt — no coding needed.",
    features: [
      "Build gaming tools & fan sites fast",
      "Instant deployment on the Internet Computer",
      "No coding experience required",
    ],
    url: "https://caffeine.ai",
    type: "gamers",
  },
  {
    id: "blackbox-ai-gamers",
    name: "Blackbox AI",
    emoji: "🖤",
    rating: 4.6,
    category: "AI Coding Assistant",
    description:
      "Blackbox AI helps gamers who code build mods, scripts, and tools faster. It generates, explains, and debugs code across 20+ languages with AI precision.",
    features: [
      "AI code generation for mods & scripts",
      "Code search from 500M+ snippets",
      "Supports 20+ programming languages",
    ],
    url: "https://blackbox.ai",
    type: "gamers",
  },
];
