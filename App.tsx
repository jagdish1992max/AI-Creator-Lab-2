import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';
const HEADING_FONT_URL =
  'https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium';
const BODY_FONT_URL =
  'https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg';

const SENSITIVITY = 0.8;
const CONTACT_EMAIL = 'Jdbutiya@gmail.com';
const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@jdreviewmobile';
const TYPEWRITER_TEXT =
  'Glad you stopped in. Good taste tends to find us. Now, what are we building?';

interface TypewriterResult {
  displayed: string;
  done: boolean;
}

function useTypewriter(
  text: string,
  speed: number = 38,
  startDelay: number = 600
): TypewriterResult {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setIndex(0);
    setStarted(false);
    const delayTimer = window.setTimeout(() => {
      setStarted(true);
    }, startDelay);

    return () => window.clearTimeout(delayTimer);
  }, [text, startDelay]);

  useEffect(() => {
    if (!started) return;
    if (index >= text.length) return;

    const intervalId = window.setInterval(() => {
      setIndex((prev) => {
        if (prev + 1 >= text.length) {
          window.clearInterval(intervalId);
          return text.length;
        }
        return prev + 1;
      });
    }, speed);

    return () => window.clearInterval(intervalId);
  }, [started, text, speed, index >= text.length]);

  return {
    displayed: text.slice(0, index),
    done: index >= text.length,
  };
}

type PanelKey =
  | 'aria'
  | 'courses'
  | 'prompts'
  | 'videos'
  | 'resources'
  | 'community'
  | 'labs'
  | 'studio'
  | 'contact'
  | 'pitch'
  | 'hello'
  | null;

type CourseCategory =
  | 'All'
  | 'AI Fundamentals'
  | 'Prompt Engineering'
  | 'AI Coding & Agents'
  | 'AI Video & Reels'
  | 'Automation & MCP'
  | 'Generative Design';

type CourseLevel = 'All' | 'Beginner' | 'Intermediate' | 'Advanced';

interface Course {
  id: string;
  code: string;
  title: string;
  category: Exclude<CourseCategory, 'All'>;
  level: Exclude<CourseLevel, 'All'>;
  duration: string;
  modulesCount: number;
  language: string;
  access: 'Free' | 'Pro';
  summary: string;
  tools: string[];
  syllabus: string[];
}

interface LearningPath {
  id: string;
  tag: string;
  title: string;
  description: string;
  courseIds: string[];
}

type PromptCategory = 'All' | 'Reels & Hooks' | 'YouTube Scripts' | 'Coding & CLI' | 'Automation' | 'Visuals';

interface PromptTemplate {
  id: string;
  title: string;
  category: Exclude<PromptCategory, 'All'>;
  model: string;
  description: string;
  prompt: string;
}

type VideoFormat = 'All' | '9:16 Reel / Short' | 'YouTube Deep Dive';

interface VideoItem {
  id: string;
  title: string;
  format: Exclude<VideoFormat, 'All'>;
  topic: string;
  duration: string;
  accent: string;
  summary: string;
  takeaways: string[];
}

type ResourcePricing = 'All' | 'Free' | 'Freemium' | 'Open Source';

interface ToolDirectoryItem {
  id: string;
  name: string;
  category: string;
  pricing: Exclude<ResourcePricing, 'All'>;
  useCase: string;
}

interface StarterKit {
  id: string;
  filename: string;
  title: string;
  format: string;
  description: string;
  content: string;
}

interface AriaMessage {
  id: string;
  sender: 'aria' | 'user';
  text: string;
  recommendedCourseIds?: string[];
  quickAction?: { label: string; panel: Exclude<PanelKey, null> };
}

interface SectionItem {
  tag: string;
  title: string;
  summary: string;
}

const COURSES: Course[] = [
  {
    id: 'ai-fundamentals',
    code: 'ACL-01',
    title: 'AI Fundamentals & LLM Mastery',
    category: 'AI Fundamentals',
    level: 'Beginner',
    duration: '4.5 hrs',
    modulesCount: 6,
    language: 'Hinglish',
    access: 'Free',
    summary:
      'Zero se foundation tak: LLMs kaise kaam karte hain, ChatGPT vs Claude vs Gemini kab use karein, aur daily research workflows.',
    tools: ['Gemini', 'Claude', 'ChatGPT', 'NotebookLM'],
    syllabus: [
      'How LLMs Think: Tokens, Context Windows & Reasoning',
      'Choosing the Right Model for Writing, Coding & Vision',
      'Research & Study Systems with NotebookLM',
      'Fact-Checking, Hallucination Control & Citations',
      'Building Your Personal AI Daily Stack',
      'Capstone: Personal Knowledge Workflow Setup',
    ],
  },
  {
    id: 'prompt-engineering',
    code: 'ACL-02',
    title: 'Prompt Engineering Blueprint',
    category: 'Prompt Engineering',
    level: 'Beginner',
    duration: '5 hrs',
    modulesCount: 8,
    language: 'Hinglish',
    access: 'Free',
    summary:
      'System prompts, few-shot framing, chain-of-thought, aur reusable prompt libraries jo har baar consistent output dein.',
    tools: ['Claude', 'Gemini', 'ChatGPT'],
    syllabus: [
      'Anatomy of a High-Signal System Prompt',
      'Role, Constraints & Output Formatting (JSON / Markdown)',
      'Few-Shot Examples for Matching Your Writing Voice',
      'Iterative Critique & Self-Refinement Loops',
      'Hinglish Scriptwriting & Hook Generation Prompts',
      'Building a Reusable Personal Prompt Vault',
    ],
  },
  {
    id: 'ai-coding-cli',
    code: 'ACL-03',
    title: 'Claude Code & Gemini CLI Mastery',
    category: 'AI Coding & Agents',
    level: 'Intermediate',
    duration: '7 hrs',
    modulesCount: 10,
    language: 'Hinglish',
    access: 'Pro',
    summary:
      'Terminal-first AI pair programming: React/Vite apps, Python scripts, debugging, aur Termux/GitHub Actions deployment.',
    tools: ['Claude Code', 'Gemini CLI', 'Vite', 'GitHub Actions'],
    syllabus: [
      'Setting Up Claude Code & Gemini CLI (Desktop + Termux)',
      'Project Context Files, Rules & Reusable Skills',
      'Scaffolding Full-Stack React + TypeScript + Tailwind Apps',
      'Debugging, Refactoring & Automated Test Loops',
      'Cloud Builds with GitHub Actions & One-Click Deploys',
      'Capstone: Ship a Production Web App from Terminal',
    ],
  },
  {
    id: 'ai-video-reels',
    code: 'ACL-04',
    title: 'AI Video, Reels & Motion Graphics Lab',
    category: 'AI Video & Reels',
    level: 'Beginner',
    duration: '6 hrs',
    modulesCount: 9,
    language: 'Hinglish',
    access: 'Pro',
    summary:
      '9:16 vertical Reels aur YouTube Shorts ko code + AI se banao: kinetic captions, Remotion/FFmpeg pipelines, aur cinematic pacing.',
    tools: ['Remotion', 'FFmpeg', 'Veo / AI Video', 'ElevenLabs / TTS'],
    syllabus: [
      '0.35s Hook Architecture & High-Retention Hinglish Scripts',
      'Code-to-Video Motion Graphics with Python & FFmpeg',
      'Remotion Product Promos & Beat-Synced Shot Cards',
      'AI B-Roll, Parallax Storytelling & Visual Consistency',
      'Voiceover Cleanup, SFX Layering & Loudness Mixing',
      'Publishing Metadata: Titles, Captions & SEO Tags',
    ],
  },
  {
    id: 'agents-mcp',
    code: 'ACL-05',
    title: 'AI Agents & MCP (Model Context Protocol)',
    category: 'Automation & MCP',
    level: 'Advanced',
    duration: '9 hrs',
    modulesCount: 12,
    language: 'Hinglish',
    access: 'Pro',
    summary:
      'Custom MCP servers, tool-calling agents, multi-agent orchestration, aur custom reusable AI skills banana seekho.',
    tools: ['MCP', 'TypeScript', 'Python', 'Gemini / Claude APIs'],
    syllabus: [
      'Agent Architecture: Memory, Tools & Planning Loops',
      'Understanding Model Context Protocol (MCP) Servers',
      'Building Your First Custom MCP Server in TypeScript',
      'Connecting Local Files, Drive, Gmail & Web APIs Safely',
      'Multi-Agent Delegation & Evaluation Guardrails',
      'Capstone: Autonomous Creator Research & Publishing Agent',
    ],
  },
  {
    id: 'nocode-automation',
    code: 'ACL-06',
    title: 'No-Code AI Automation (n8n & Make)',
    category: 'Automation & MCP',
    level: 'Intermediate',
    duration: '5.5 hrs',
    modulesCount: 8,
    language: 'Hinglish',
    access: 'Pro',
    summary:
      'Bina heavy coding ke automated pipelines: trend alerts, YouTube topic mining, CRM updates, aur Telegram/WhatsApp AI bots.',
    tools: ['n8n', 'Make', 'Webhooks', 'Google Sheets'],
    syllabus: [
      'Triggers, Webhooks & API Nodes Explained Simply',
      'Automated Daily AI News & Trend Digest Pipeline',
      'YouTube Script-to-Sheet Content Calendar Automation',
      'Building a Custom WhatsApp / Telegram Assistant Bot',
      'Error Handling, Rate Limits & Cost Optimization',
    ],
  },
  {
    id: 'generative-visuals',
    code: 'ACL-07',
    title: 'Generative Visuals & Thumbnail Lab',
    category: 'Generative Design',
    level: 'Beginner',
    duration: '4 hrs',
    modulesCount: 7,
    language: 'Hinglish',
    access: 'Free',
    summary:
      'Consistent AI characters, studio lighting prompts, brand assets, aur high-CTR YouTube thumbnails design karna.',
    tools: ['Imagen', 'Flux', 'Midjourney', 'Figma'],
    syllabus: [
      'Composition, Lens & Lighting Vocabulary for AI Images',
      'Consistent Character & Brand Style References',
      'High-CTR Tech & AI YouTube Thumbnail Workflows',
      'Upscaling, Inpainting & Clean Typography Overlays',
    ],
  },
  {
    id: 'vibe-coding',
    code: 'ACL-08',
    title: 'Vibe Coding: Idea to Live Product',
    category: 'AI Coding & Agents',
    level: 'Beginner',
    duration: '5 hrs',
    modulesCount: 8,
    language: 'Hinglish',
    access: 'Free',
    summary:
      'Non-coders aur creators ke liye: AI ke saath apni khud ki websites, SaaS tools, aur Android utility apps launch karo.',
    tools: ['React', 'Tailwind CSS', 'Vercel', 'GitHub'],
    syllabus: [
      'Turning Rough Ideas into Clear Product Specs',
      'Prompting Clean UI/UX Instead of Generic Templates',
      'Adding Interactive State, Forms & Local Storage',
      'Custom Domains, SEO & Free Cloud Hosting',
    ],
  },
  {
    id: 'rag-knowledge',
    code: 'ACL-09',
    title: 'RAG & Custom AI Knowledge Bases',
    category: 'AI Coding & Agents',
    level: 'Advanced',
    duration: '8 hrs',
    modulesCount: 10,
    language: 'Hinglish',
    access: 'Pro',
    summary:
      'Embeddings, vector search, document chunking, aur apne PDFs/notes par grounded private AI chat systems banana.',
    tools: ['Python', 'Embeddings', 'Vector DB', 'FastAPI'],
    syllabus: [
      'Chunking Strategies & Semantic Embeddings',
      'Hybrid Search (Keyword + Vector) for High Accuracy',
      'Citation Grounding & Zero-Hallucination Prompting',
      'Deploying a Fast Private Knowledge Assistant',
    ],
  },
  {
    id: 'ai-audio-sfx',
    code: 'ACL-10',
    title: 'AI Audio, Voiceovers & Sound Design',
    category: 'AI Video & Reels',
    level: 'Intermediate',
    duration: '3.5 hrs',
    modulesCount: 6,
    language: 'Hinglish',
    access: 'Free',
    summary:
      'Creator-grade audio: AI voice synthesis, custom background music, whoosh/riser SFX, aur crisp vocal mixing.',
    tools: ['Lyria / AI Music', 'TTS', 'FFmpeg', 'Audacity'],
    syllabus: [
      'Recording & Enhancing Self-Recorded Voiceovers with AI',
      'Natural Hinglish Narration & Two-Speaker Podcast Audio',
      'Generating Custom Royalty-Free Background Tracks',
      'Beat-Synced SFX & Broadcast Loudness (-14 LUFS)',
    ],
  },
];

const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'AI Fundamentals',
  'Prompt Engineering',
  'AI Coding & Agents',
  'AI Video & Reels',
  'Automation & MCP',
  'Generative Design',
];

const COURSE_LEVELS: CourseLevel[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'creator-track',
    tag: 'TRACK 01 · CREATORS',
    title: 'AI Content Creator Track',
    description:
      'Hinglish Reels, Shorts, thumbnails, audio mixing, aur AI-powered scripting se end-to-end channel workflow build karo.',
    courseIds: ['ai-fundamentals', 'prompt-engineering', 'generative-visuals', 'ai-video-reels', 'ai-audio-sfx'],
  },
  {
    id: 'builder-track',
    tag: 'TRACK 02 · BUILDERS',
    title: 'AI Product & Vibe Coding Track',
    description:
      'Zero se production tak: AI copilots aur CLI agents ke saath apni websites, SaaS tools, aur custom apps ship karo.',
    courseIds: ['ai-fundamentals', 'vibe-coding', 'ai-coding-cli', 'rag-knowledge'],
  },
  {
    id: 'automation-track',
    tag: 'TRACK 03 · AUTOMATION',
    title: 'AI Agents & Automation Track',
    description:
      'No-code workflows se lekar custom MCP servers aur autonomous multi-agent systems tak sab automate karo.',
    courseIds: ['prompt-engineering', 'nocode-automation', 'agents-mcp'],
  },
];

const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'reel-hook-035',
    title: '0.35s Viral Hinglish Reel Hook',
    category: 'Reels & Hooks',
    model: 'Gemini / Claude',
    description: 'High-retention opening hook + 3-beat script structure for 9:16 AI Reels & Shorts.',
    prompt: `Act as a senior Hinglish tech creator strategist. Topic: [INSERT AI TOOL OR TOPIC].
Write 5 scroll-stopping hooks under 8 words each (Roman Hinglish, punchy, zero cringe).
Then pick the strongest hook and write a 45-second vertical script formatted as:
- [0:00-0:03] Visual Cover + Hook
- [0:03-0:25] 3 rapid demo milestones with on-screen caption text (max 5 words per beat)
- [0:25-0:40] Real-world payoff / why it matters
- [0:40-0:45] Signature clean Follow CTA`,
  },
  {
    id: 'yt-review-script',
    title: 'AI Tool Deep-Dive YouTube Script',
    category: 'YouTube Scripts',
    model: 'Claude / Gemini',
    description: 'Structured 6-minute YouTube tutorial script with timestamps, B-roll cues, and honest pros/cons.',
    prompt: `Write a 6-minute conversational Hinglish YouTube script reviewing [INSERT TOOL].
Tone: sharp, practical, zero hype. Structure:
1. Cold Open (15s): Show the final output first.
2. What It Actually Solves (45s): One real problem.
3. Live Walkthrough (3m): Step-by-step setup + 2 practical workflows.
4. Honest Limits (1m): Pricing, speed, and where it fails.
5. Verdict (30s): Who should use it vs skip it.
Include [B-ROLL] and [ON-SCREEN TEXT] cues inline.`,
  },
  {
    id: 'cli-app-spec',
    title: 'Claude Code / Gemini CLI App Spec',
    category: 'Coding & CLI',
    model: 'Claude Code / Gemini CLI',
    description: 'Turn a rough idea into a build-ready React + TypeScript + Tailwind architecture prompt.',
    prompt: `You are my staff frontend engineer. Before writing code, create a concise technical spec for [INSERT APP IDEA] using React, TypeScript, Vite, and Tailwind CSS.
Include:
1. Core user flows & state schema
2. Component hierarchy (keep it minimal, zero bloated UI libraries)
3. Edge cases (empty states, mobile responsiveness, keyboard shortcuts)
4. Exact file structure
Wait for my "go" before generating files, then implement everything cleanly with zero placeholders.`,
  },
  {
    id: 'mcp-server-builder',
    title: 'Custom MCP Server Blueprint',
    category: 'Automation',
    model: 'Claude / Gemini',
    description: 'Design a clean TypeScript MCP server with typed schemas and safe error handling.',
    prompt: `Design a Model Context Protocol (MCP) server in TypeScript that connects my AI assistant to [INSERT SERVICE / LOCAL FOLDER].
Define:
- 3 focused tool names with strict JSON input schemas
- Read-only vs write permission boundaries
- Structured error messages that help the model self-correct
- Step-by-step config snippet to register it in Claude Code and Gemini CLI.`,
  },
  {
    id: 'n8n-digest-flow',
    title: 'n8n Daily AI News Pipeline Prompt',
    category: 'Automation',
    model: 'Gemini / ChatGPT',
    description: 'Generate an n8n workflow plan that fetches AI news, summarizes in Hinglish, and sends to Telegram.',
    prompt: `Design an n8n workflow that runs every morning at 8:00 AM IST:
1. Fetch top AI releases from RSS feeds (OpenAI, Anthropic, Google DeepMind, Hugging Face).
2. Deduplicate items from the last 24 hours.
3. Use an LLM node to rank the top 5 stories and write a 2-line Hinglish creator angle for each.
4. Push the formatted brief to Telegram and append it to a Google Sheet content calendar.
Output node-by-node settings and the exact LLM system prompt.`,
  },
  {
    id: 'thumbnail-brief',
    title: 'High-CTR Tech Thumbnail Concept',
    category: 'Visuals',
    model: 'Imagen / Flux',
    description: 'Create 3 clean, clutter-free visual thumbnail concepts with bold 2-word typography.',
    prompt: `Create 3 high-CTR YouTube thumbnail concepts for a video titled "[INSERT VIDEO TITLE]".
Rules:
- Max 2-3 words of huge readable text (never repeat the full title)
- High foreground/background contrast, clean studio lighting, zero visual clutter
- Specify exact camera angle, lighting color, subject expression, and text placement for each concept
- Include a ready-to-paste image generation prompt (text-free background) for the best concept.`,
  },
];

const PROMPT_CATEGORIES: PromptCategory[] = [
  'All',
  'Reels & Hooks',
  'YouTube Scripts',
  'Coding & CLI',
  'Automation',
  'Visuals',
];

const VIDEO_SHOWCASE: VideoItem[] = [
  {
    id: 'vid-cli-termux',
    title: 'Claude Code + Gemini CLI Android Termux Mein Kaise Chalayein',
    format: '9:16 Reel / Short',
    topic: 'Coding',
    duration: '0:58',
    accent: 'from-zinc-900 to-zinc-700',
    summary:
      'Phone se hi full AI coding workflow: Termux setup, API keys, aur GitHub Actions se cloud builds.',
    takeaways: [
      'Termux environment + Node/Python lightweight setup',
      'Terminal se live React aur Android APK triggers',
      'Zero laptop dependency creator workflow',
    ],
  },
  {
    id: 'vid-code-se-video',
    title: 'Code Se Viral Reels Banao: Python + FFmpeg + Remotion Pipeline',
    format: 'YouTube Deep Dive',
    topic: 'Video Lab',
    duration: '11:40',
    accent: 'from-neutral-900 to-stone-700',
    summary:
      'Editing timeline chhodo—script aur voiceover daal ke 1080x1920 kinetic motion-graphics video render karo.',
    takeaways: [
      'Word-level caption timing aur 0.35s bold opening cover',
      'Clean editorial typography + smooth easing curves',
      'Automated VO + SFX loudness mixing (-14 LUFS)',
    ],
  },
  {
    id: 'vid-mcp-explained',
    title: 'MCP (Model Context Protocol) Simple Hinglish Mein — Real Demo',
    format: 'YouTube Deep Dive',
    topic: 'Automation',
    duration: '09:15',
    accent: 'from-stone-900 to-zinc-800',
    summary:
      'AI models ko apne local files, Drive, aur custom APIs se safely kaise connect karein using MCP.',
    takeaways: [
      'Why MCP replaces messy copy-pasting between apps',
      'Live custom MCP tool call demo in under 5 minutes',
      'Best free open-source MCP servers for creators',
    ],
  },
  {
    id: 'vid-vibe-coding',
    title: 'Sirf Prompt Se Full Agency Website + Mobile App Kaise Banayein',
    format: '9:16 Reel / Short',
    topic: 'AI Tools',
    duration: '0:52',
    accent: 'from-zinc-800 to-neutral-600',
    summary:
      'Generic AI templates avoid karke Swiss-minimalist UI, mouse-scrub video, aur crisp interactions kaise prompt karein.',
    takeaways: [
      'Exact font, spacing, and motion specs prompt mein dena',
      'Responsive mobile + desktop polish in one pass',
      'Free Vite + Vercel live deployment steps',
    ],
  },
  {
    id: 'vid-ai-agents',
    title: 'Apna Personal AI Research Agent Banao (Zero Monthly Fee)',
    format: 'YouTube Deep Dive',
    topic: 'Automation',
    duration: '13:20',
    accent: 'from-neutral-950 to-zinc-700',
    summary:
      'Daily trending AI tools aur YouTube ideas automatically research karke Google Sheet mein save karne wala agent.',
    takeaways: [
      'RSS + Web Search + LLM ranking workflow in n8n',
      'Automatic Hinglish title aur hook suggestions',
      'Daily 8 AM Telegram/Email digest setup',
    ],
  },
  {
    id: 'vid-prompt-hacks',
    title: '90% Log Galat Prompt Likhte Hain — 3 Frameworks Jo Kaam Karte Hain',
    format: '9:16 Reel / Short',
    topic: 'AI Tools',
    duration: '0:49',
    accent: 'from-zinc-900 to-neutral-700',
    summary:
      'Context-Constraint-Output framework jo ChatGPT, Claude, aur Gemini teeno par output quality 3x kar deta hai.',
    takeaways: [
      'Role + Hard Constraints + Output Format formula',
      'Few-shot examples se apna exact Hinglish tone lock karna',
      'Self-critique prompt trick for zero fluff',
    ],
  },
];

const TOOLS_DIRECTORY: ToolDirectoryItem[] = [
  {
    id: 't-claude-code',
    name: 'Claude Code',
    category: 'AI Coding',
    pricing: 'Freemium',
    useCase: 'Terminal-first agentic coding, multi-file refactoring, and architecture.',
  },
  {
    id: 't-gemini-cli',
    name: 'Gemini CLI',
    category: 'AI Coding',
    pricing: 'Open Source',
    useCase: 'Fast open-source CLI agent with huge context window and MCP support.',
  },
  {
    id: 't-remotion',
    name: 'Remotion',
    category: 'AI Video',
    pricing: 'Open Source',
    useCase: 'Programmatic React videos, product promos, and animated shot cards.',
  },
  {
    id: 't-n8n',
    name: 'n8n',
    category: 'Automation',
    pricing: 'Open Source',
    useCase: 'Self-hostable visual workflow automation with native AI agent nodes.',
  },
  {
    id: 't-notebooklm',
    name: 'NotebookLM',
    category: 'Research',
    pricing: 'Free',
    useCase: 'Source-grounded study notebooks, PDF synthesis, and audio overviews.',
  },
  {
    id: 't-ffmpeg',
    name: 'FFmpeg',
    category: 'AI Video',
    pricing: 'Open Source',
    useCase: 'Frame-accurate rendering, audio loudness normalization, and video encoding.',
  },
  {
    id: 't-imagen',
    name: 'Imagen / Flux',
    category: 'Visuals',
    pricing: 'Freemium',
    useCase: 'Clean editorial visuals, consistent brand assets, and thumbnail art.',
  },
  {
    id: 't-mcp',
    name: 'Model Context Protocol',
    category: 'Agents',
    pricing: 'Open Source',
    useCase: 'Universal open standard for connecting LLMs to local tools and APIs.',
  },
];

const STARTER_KITS: StarterKit[] = [
  {
    id: 'kit-prompts',
    filename: 'ai-creator-lab-prompt-cheatsheet.md',
    title: 'Hinglish Prompt Engineering Cheat Sheet',
    format: 'Markdown (.md)',
    description: 'Compact 1-page reference for system prompts, Reels hooks, and coding specs.',
    content: `# AI Creator Lab — Prompt Engineering Cheat Sheet

## 1. The 4-Part Formula
- **Role:** Who should the model act as? (e.g., "Senior Hinglish tech creator")
- **Context:** Audience, platform (9:16 Reel, YouTube, Web App), and goal.
- **Constraints:** Word count, tone (Roman Hinglish, zero fluff), format (JSON/bullets).
- **Examples:** 1–2 samples of the exact style you want.

## 2. 0.35s Reel Hook Prompt
"Topic: [TOPIC]. Give 5 scroll-stopping Roman Hinglish hooks under 8 words. Avoid clichés."

## 3. Coding Spec-First Prompt
"Before writing code, output a concise component tree, state schema, and edge cases. Wait for my approval."

## 4. Self-Critique Pass
"Review your previous answer, cut filler by 30%, and replace vague claims with concrete steps."
`,
  },
  {
    id: 'kit-mcp',
    filename: 'mcp-starter-config.json',
    title: 'MCP Server Starter Config',
    format: 'JSON (.json)',
    description: 'Ready-to-edit MCP configuration template for connecting local filesystem & fetch tools.',
    content: `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "./projects"]
    },
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
`,
  },
  {
    id: 'kit-n8n',
    filename: 'n8n-daily-ai-digest-template.json',
    title: 'n8n Daily AI News Digest Template',
    format: 'JSON (.json)',
    description: 'Starter workflow structure for scheduled RSS fetch -> LLM Hinglish summary -> Telegram alert.',
    content: `{
  "name": "AI Creator Lab - Daily AI Digest",
  "nodes": [
    { "name": "Daily 8AM IST Trigger", "type": "n8n-nodes-base.scheduleTrigger" },
    { "name": "Fetch AI RSS Feeds", "type": "n8n-nodes-base.rssFeedRead" },
    { "name": "Rank & Summarize in Hinglish", "type": "@n8n/n8n-nodes-langchain.chainLlm" },
    { "name": "Send to Telegram", "type": "n8n-nodes-base.telegram" }
  ],
  "notes": "Import into n8n and add your LLM + Telegram credentials."
}
`,
  },
  {
    id: 'kit-reels',
    filename: 'reels-production-checklist.md',
    title: '9:16 Reels & Shorts Production Checklist',
    format: 'Markdown (.md)',
    description: 'Pre-publish workflow covering 0.35s cover, kinetic captions, -14 LUFS audio, and SEO tags.',
    content: `# AI Creator Lab — 9:16 Reels & Shorts Checklist

- [ ] 0.35s bold opening cover frame (readable on mobile grid)
- [ ] First 3 seconds hook delivers immediate curiosity or payoff
- [ ] Top kinetic captions kept inside safe zone (avoid bottom UI overlap)
- [ ] Voiceover denoised + normalized around -14 LUFS
- [ ] Subtle SFX on key transitions & milestone steps
- [ ] Clean Follow CTA in final 3 seconds
- [ ] Hinglish title, 2-line caption, and 5–8 targeted SEO hashtags ready
`,
  },
];

const SECTION_CONTENT: Record<
  'labs' | 'studio',
  { heading: string; lead: string; items: SectionItem[] }
> = {
  labs: {
    heading: 'Labs',
    lead: 'Experimental AI agents, automated creator pipelines, and rapid prototypes shipped in public.',
    items: [
      {
        tag: '01 / AGENT',
        title: 'A.R.I.A Interface',
        summary:
          'Adaptive response layer built to route creator ideas into structured scripts, courses, and production briefs.',
      },
      {
        tag: '02 / AUTOMATION',
        title: 'Code-to-Video Engine',
        summary:
          'Programmatic vertical Reels and Shorts generated with kinetic typography, frame-accurate pacing, and voiceover sync.',
      },
      {
        tag: '03 / MOBILE',
        title: 'Creator Workflow App',
        summary:
          'Minimal daily command center for scripting, shot lists, and publishing metadata without distractions.',
      },
    ],
  },
  studio: {
    heading: 'Studio — How We Operate',
    lead: 'Small team energy, sharp editorial craft, and AI-native production from concept to final cut.',
    items: [
      {
        tag: 'STEP 01',
        title: 'Research & Angle',
        summary:
          'Every build starts by stripping away hype and finding the one sharp technical insight worth sharing.',
      },
      {
        tag: 'STEP 02',
        title: 'Prototype Fast',
        summary:
          'We test tools, prompts, and code live—shipping working demos instead of slide decks.',
      },
      {
        tag: 'STEP 03',
        title: 'Editorial Polish',
        summary:
          'Clean typography, intentional motion, and tight storytelling across web apps, Reels, and YouTube.',
      },
    ],
  },
};

const NAV_LINKS: Array<{
  label: string;
  key: Exclude<PanelKey, null | 'aria' | 'studio' | 'contact' | 'pitch' | 'hello'>;
}> = [
  { label: 'Courses', key: 'courses' },
  { label: 'Prompts', key: 'prompts' },
  { label: 'Videos', key: 'videos' },
  { label: 'Resources', key: 'resources' },
  { label: 'Community', key: 'community' },
  { label: 'Labs', key: 'labs' },
];

const WHITE_PILLS: Array<{ label: string; target: Exclude<PanelKey, null> }> = [
  { label: 'Ask A.R.I.A', target: 'aria' },
  { label: 'Explore AI courses', target: 'courses' },
  { label: 'Prompt Vault', target: 'prompts' },
  { label: 'Pitch us an idea', target: 'pitch' },
  { label: 'See how we operate', target: 'studio' },
];

const ARIA_QUICK_GOALS = [
  'I want to make AI Reels & YouTube Shorts',
  'I want to build websites & apps with AI coding',
  'I want to build AI Agents & n8n Automations',
  'I am a total beginner — give me a free roadmap',
];

function generateAriaReply(query: string): Omit<AriaMessage, 'id' | 'sender'> {
  const q = query.toLowerCase();

  if (q.includes('reel') || q.includes('video') || q.includes('short') || q.includes('youtube') || q.includes('creator') || q.includes('thumbnail') || q.includes('audio')) {
    return {
      text: 'Creator workflow ke liye best combo ye hai: pehle AI Video & Reels Lab se 9:16 motion pipeline seekho, saath mein Generative Visuals (high-CTR thumbnails) aur AI Audio & SFX cover karo. Prompt Vault mein ready Hinglish hook templates bhi mil jayenge.',
      recommendedCourseIds: ['ai-video-reels', 'generative-visuals', 'ai-audio-sfx'],
      quickAction: { label: 'Open Prompt Vault', panel: 'prompts' },
    };
  }

  if (q.includes('code') || q.includes('coding') || q.includes('app') || q.includes('web') || q.includes('cli') || q.includes('claude') || q.includes('vibe') || q.includes('rag')) {
    return {
      text: 'Agar tum AI se websites, apps, aur tools ship karna chahte ho, toh Vibe Coding se start karo aur phir Claude Code & Gemini CLI Mastery + RAG Knowledge Bases par jao. Free MCP starter kit Resources tab mein ready hai.',
      recommendedCourseIds: ['vibe-coding', 'ai-coding-cli', 'rag-knowledge'],
      quickAction: { label: 'Open Resources & Kits', panel: 'resources' },
    };
  }

  if (q.includes('agent') || q.includes('mcp') || q.includes('auto') || q.includes('n8n') || q.includes('bot') || q.includes('workflow')) {
    return {
      text: 'Automation aur Agents ke liye strong path: Prompt Engineering Blueprint se structured outputs master karo, phir No-Code AI Automation (n8n & Make) aur AI Agents & MCP course complete karo.',
      recommendedCourseIds: ['prompt-engineering', 'nocode-automation', 'agents-mcp'],
      quickAction: { label: 'Download n8n & MCP Kits', panel: 'resources' },
    };
  }

  return {
    text: 'Zero se solid start ke liye 3 free courses best hain: AI Fundamentals & LLM Mastery, Prompt Engineering Blueprint, aur Vibe Coding. Inse tumhara foundation + first live project dono ek hafte mein ready ho jayega.',
    recommendedCourseIds: ['ai-fundamentals', 'prompt-engineering', 'vibe-coding'],
    quickAction: { label: 'Browse All 10 Courses', panel: 'courses' },
  };
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelKey>(null);

  // Courses catalog interactive state
  const [coursesTab, setCoursesTab] = useState<'catalog' | 'paths' | 'enrolled'>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('All');
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel>('All');
  const [courseSearch, setCourseSearch] = useState('');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [enrolledIds, setEnrolledIds] = useState<string[]>(['ai-fundamentals']);
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  // A.R.I.A interactive assistant state
  const [ariaInput, setAriaInput] = useState('');
  const [ariaMessages, setAriaMessages] = useState<AriaMessage[]>([
    {
      id: 'aria-welcome',
      sender: 'aria',
      text: 'Hey! Main A.R.I.A hoon — AI Creator Lab ka guide. Batao tum kya seekhna ya build karna chahte ho (Reels, AI Coding, Agents, ya Beginner Roadmap), main best courses aur starter kits suggest kar dunga.',
    },
  ]);

  // Prompt Vault state
  const [promptCategory, setPromptCategory] = useState<PromptCategory>('All');
  const [promptSearch, setPromptSearch] = useState('');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Videos Showcase state
  const [videoFormat, setVideoFormat] = useState<VideoFormat>('All');
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(null);

  // Resources & Starter Kits state
  const [resourcesTab, setResourcesTab] = useState<'kits' | 'tools'>('kits');
  const [toolPricing, setToolPricing] = useState<ResourcePricing>('All');
  const [previewKitId, setPreviewKitId] = useState<string | null>(null);
  const [downloadedKitId, setDownloadedKitId] = useState<string | null>(null);

  // Community & Newsletter state
  const [digestName, setDigestName] = useState('');
  const [digestEmail, setDigestEmail] = useState('');
  const [digestTrack, setDigestTrack] = useState('AI Creators');
  const [digestSubscribed, setDigestSubscribed] = useState(false);
  const [joinedChannels, setJoinedChannels] = useState<Record<string, boolean>>({});

  // Contact / inquiry form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 38, 600);

  // Inject Helvetica Now Display webfont stylesheets
  useEffect(() => {
    const urls = [HEADING_FONT_URL, BODY_FONT_URL];
    urls.forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }, []);

  // Show action pills 400ms after page load (independent of typewriter)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  // Close panels on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePanel(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerSeek = useCallback((video: HTMLVideoElement) => {
    if (isSeekingRef.current) return;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    const clamped = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    targetTimeRef.current = clamped;

    if (Math.abs(video.currentTime - clamped) > 0.005) {
      isSeekingRef.current = true;
      video.currentTime = clamped;
    }
  }, []);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      isSeekingRef.current = false;
      return;
    }

    const clamped = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    if (Math.abs(video.currentTime - clamped) > 0.01) {
      video.currentTime = clamped;
    } else {
      isSeekingRef.current = false;
    }
  }, []);

  // Mouse-scrub (and touch-scrub) controller for background video
  useEffect(() => {
    const handlePointerDelta = (currentX: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = currentX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        targetTimeRef.current = video.currentTime;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      const width = Math.max(window.innerWidth, 1);
      const timeOffset = (delta / width) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeOffset)
      );

      triggerSeek(video);
    };

    const onMouseMove = (e: MouseEvent) => {
      handlePointerDelta(e.clientX);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        prevXRef.current = e.touches[0].clientX;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerDelta(e.touches[0].clientX);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [triggerSeek]);

  const copyTextSafe = useCallback(async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
      // Fallback below
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy fallback error
    }
    document.body.removeChild(textarea);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    await copyTextSafe(CONTACT_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, [copyTextSafe]);

  const handleCopyPrompt = useCallback(
    async (item: PromptTemplate) => {
      await copyTextSafe(item.prompt);
      setCopiedPromptId(item.id);
      window.setTimeout(() => {
        setCopiedPromptId((prev) => (prev === item.id ? null : prev));
      }, 2000);
    },
    [copyTextSafe]
  );

  const handleDownloadKit = useCallback((kit: StarterKit) => {
    const mime = kit.filename.endsWith('.json') ? 'application/json' : 'text/markdown';
    const blob = new Blob([kit.content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = kit.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedKitId(kit.id);
    window.setTimeout(() => {
      setDownloadedKitId((prev) => (prev === kit.id ? null : prev));
    }, 2200);
  }, []);

  const openPanel = useCallback((panel: PanelKey) => {
    setMobileMenuOpen(false);
    setFormSubmitted(false);
    setActivePanel(panel);
  }, []);

  const toggleEnroll = useCallback((courseId: string) => {
    setEnrolledIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  }, []);

  const enrollInTrack = useCallback((courseIds: string[]) => {
    setEnrolledIds((prev) => {
      const next = new Set(prev);
      courseIds.forEach((id) => next.add(id));
      return Array.from(next);
    });
    setCoursesTab('enrolled');
  }, []);

  const toggleModuleComplete = useCallback((courseId: string, moduleIdx: number) => {
    const key = `${courseId}:${moduleIdx}`;
    setCompletedModules((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const sendAriaQuery = useCallback((rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    const reply = generateAriaReply(text);
    const now = Date.now();
    setAriaMessages((prev) => [
      ...prev,
      { id: `u-${now}`, sender: 'user', text },
      { id: `a-${now + 1}`, sender: 'aria', ...reply },
    ]);
    setAriaInput('');
  }, []);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedCategory !== 'All' && course.category !== selectedCategory) return false;
      if (selectedLevel !== 'All' && course.level !== selectedLevel) return false;
      if (q) {
        const haystack = [
          course.title,
          course.category,
          course.summary,
          course.code,
          ...course.tools,
          ...course.syllabus,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedLevel, courseSearch]);

  const enrolledCourses = useMemo(
    () => COURSES.filter((c) => enrolledIds.includes(c.id)),
    [enrolledIds]
  );

  const filteredPrompts = useMemo(() => {
    const q = promptSearch.trim().toLowerCase();
    return PROMPT_TEMPLATES.filter((item) => {
      if (promptCategory !== 'All' && item.category !== promptCategory) return false;
      if (q) {
        const haystack = `${item.title} ${item.category} ${item.description} ${item.prompt}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [promptCategory, promptSearch]);

  const filteredVideos = useMemo(() => {
    return VIDEO_SHOWCASE.filter((v) => videoFormat === 'All' || v.format === videoFormat);
  }, [videoFormat]);

  const filteredTools = useMemo(() => {
    return TOOLS_DIRECTORY.filter((t) => toolPricing === 'All' || t.pricing === toolPricing);
  }, [toolPricing]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;
    setFormSubmitted(true);
  };

  const handleDigestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!digestName.trim() || !digestEmail.trim()) return;
    setDigestSubscribed(true);
  };

  const isContactMode =
    activePanel === 'contact' || activePanel === 'pitch' || activePanel === 'hello';

  const isWidePanel =
    activePanel === 'courses' ||
    activePanel === 'prompts' ||
    activePanel === 'videos' ||
    activePanel === 'resources' ||
    activePanel === 'aria';

  const contactHeading =
    activePanel === 'pitch'
      ? 'Pitch us an idea'
      : activePanel === 'hello'
      ? 'Send a brief hello'
      : 'Get in touch';

  const contactPlaceholder =
    activePanel === 'pitch'
      ? 'Tell us about the AI tool, workflow, or collab you want to build...'
      : activePanel === 'hello'
      ? 'Drop a quick note for JD & the AI Creator Lab team...'
      : 'What are we building together?';

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-[#ecece8] text-black"
      style={{ fontFamily: 'var(--font-body)' }}
    >
      <style>{`
        :root {
          --font-heading: 'HelveticaNowDisplay-Medium', 'Helvetica Neue', Arial, sans-serif;
          --font-body: 'HelveticaNowDisplayW01-Rg', 'Helvetica Neue', Arial, sans-serif;
        }
        body {
          font-family: var(--font-body);
          margin: 0;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .aria-blink-cursor {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      {/* BACKGROUND VIDEO (mouse-scrub controlled) */}
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          objectFit: 'cover',
          objectPosition: '70% center',
        }}
      />

      {/* NAVBAR (fixed, z-index: 10) */}
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center">
        {/* Logo (left) */}
        <button
          type="button"
          onClick={() => openPanel(null)}
          className="flex flex-row items-center gap-3 text-left cursor-pointer bg-transparent border-0 p-0"
          aria-label="AI Creator Lab Home"
        >
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-black leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            AI Creator Lab&reg;
          </span>
          <span
            className="text-[25px] sm:text-[30px] text-black select-none leading-none"
            style={{ letterSpacing: '-0.02em' }}
            aria-hidden="true"
          >
            &#10035;&#65038;
          </span>
        </button>

        {/* Desktop nav links (center, hidden below md) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-row items-center text-[19px] lg:text-[23px] text-black"
        >
          {NAV_LINKS.map((item, idx) => (
            <React.Fragment key={item.key}>
              <button
                type="button"
                onClick={() => openPanel(item.key)}
                className="hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0 text-black text-[19px] lg:text-[23px]"
              >
                {item.label}
              </button>
              {idx < NAV_LINKS.length - 1 && (
                <span className="select-none whitespace-pre" aria-hidden="true">
                  {', '}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <button
          type="button"
          onClick={() => openPanel('contact')}
          className="hidden md:inline-block text-[19px] lg:text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0"
        >
          Get in touch
        </button>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-1 bg-transparent border-0 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* MOBILE OVERLAY (z-index: 9) */}
      <div
        className="fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-6 md:hidden transition-opacity duration-300"
        style={{
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
        }}
        aria-hidden={!mobileMenuOpen}
      >
        {NAV_LINKS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => openPanel(item.key)}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity bg-transparent border-0 p-0 text-left cursor-pointer"
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => openPanel('contact')}
          className="text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity bg-transparent border-0 p-0 text-left cursor-pointer"
        >
          Get in touch
        </button>
      </div>

      {/* HERO SECTION (z-index: 1) */}
      <main className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden">
        <div className="max-w-xl relative z-10">
          {/* 1. Blurred intro label */}
          <div
            className="pointer-events-none select-none mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.3,
              fontWeight: 400,
              color: '#000',
              filter: 'blur(4px)',
            }}
          >
            Hey there, meet A.R.I.A,
            <br />
            AI Creator Lab&apos;s Adaptive Response Interface Agent
          </div>

          {/* 2. Typewriter text */}
          <p
            className="text-black mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.35,
              fontWeight: 400,
              minHeight: '54px',
            }}
          >
            {displayed}
            {!done && (
              <span
                className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] aria-blink-cursor"
                aria-hidden="true"
              />
            )}
          </p>

          {/* 3. Action pill buttons */}
          <div
            style={{
              opacity: pillsVisible ? 1 : 0,
              transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            <div className="flex flex-wrap gap-y-1">
              {WHITE_PILLS.map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => openPanel(pill.target)}
                  className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}

              {/* Outline pill button with clipboard copy */}
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy ${CONTACT_EMAIL} to clipboard`}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
              >
                <span>
                  {copied ? (
                    'Copied to clipboard'
                  ) : (
                    <>
                      Reach us:{' '}
                      <span className="underline underline-offset-1">{CONTACT_EMAIL}</span>
                    </>
                  )}
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect
                    x="4"
                    y="4"
                    width="7"
                    height="7"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M8 4V2C8 1.44772 7.55228 1 7 1H2C1.44772 1 1 1.44772 1 2V7C1 7.55228 1.44772 8 2 8H4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* INTERACTIVE SLIDE-OVER PANEL */}
      {activePanel && (
        <div
          className="fixed inset-0 z-20 flex justify-end bg-black/25 backdrop-blur-[2px]"
          onClick={() => openPanel(null)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            className={`relative w-full h-full bg-white/95 backdrop-blur-md text-black p-6 sm:p-8 flex flex-col justify-between overflow-y-auto shadow-2xl border-l border-black/10 ${
              isWidePanel ? 'max-w-3xl' : 'max-w-md'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-xs uppercase tracking-[0.14em] text-black/50"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  AI Creator Lab&reg; &#10035;&#65038;
                </span>
                <button
                  type="button"
                  onClick={() => openPanel(null)}
                  className="text-sm text-black/70 hover:text-black underline underline-offset-2 bg-transparent border-0 cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* 1. INTERACTIVE A.R.I.A CHAT & COURSE RECOMMENDER */}
              {activePanel === 'aria' && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[34px] tracking-tight leading-tight mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    A.R.I.A — AI Course Guide
                  </h2>
                  <p className="text-[15px] text-black/65 leading-relaxed mb-5">
                    Apna goal choose karo ya type karo—A.R.I.A tumhare liye exact AI courses aur starter kits pick karega.
                  </p>

                  {/* Quick goal pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {ARIA_QUICK_GOALS.map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => sendAriaQuery(goal)}
                        className="rounded-full bg-black/[0.04] hover:bg-black hover:text-white text-black border border-black/12 px-3.5 py-1.5 text-[12.5px] transition-colors cursor-pointer"
                      >
                        {goal}
                      </button>
                    ))}
                  </div>

                  {/* Conversation thread */}
                  <div className="flex flex-col gap-3.5 mb-5 max-h-[52vh] overflow-y-auto pr-1">
                    {ariaMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`rounded-2xl p-4 text-[14.5px] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-black text-white self-end max-w-[85%]'
                            : 'bg-black/[0.03] border border-black/10 text-black self-start w-full'
                        }`}
                      >
                        <div
                          className={`text-[10.5px] uppercase tracking-[0.12em] mb-1 ${
                            msg.sender === 'user' ? 'text-white/60' : 'text-black/45'
                          }`}
                        >
                          {msg.sender === 'user' ? 'You' : 'A.R.I.A'}
                        </div>
                        <p className="m-0">{msg.text}</p>

                        {msg.recommendedCourseIds && msg.recommendedCourseIds.length > 0 && (
                          <div className="mt-3.5 flex flex-col gap-2">
                            {msg.recommendedCourseIds.map((cid) => {
                              const course = COURSES.find((c) => c.id === cid);
                              if (!course) return null;
                              const isEnrolled = enrolledIds.includes(course.id);
                              return (
                                <div
                                  key={course.id}
                                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-black/10 px-3.5 py-2.5"
                                >
                                  <div>
                                    <div
                                      className="text-[14px] text-black"
                                      style={{ fontFamily: 'var(--font-heading)' }}
                                    >
                                      {course.title}
                                    </div>
                                    <div className="text-[12px] text-black/55">
                                      {course.level} &middot; {course.duration} &middot; {course.access}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => toggleEnroll(course.id)}
                                    className={`rounded-full px-3 py-1 text-[12px] cursor-pointer border transition-colors ${
                                      isEnrolled
                                        ? 'bg-white text-black border-black'
                                        : 'bg-black text-white border-black hover:opacity-85'
                                    }`}
                                  >
                                    {isEnrolled ? 'Enrolled ✓' : 'Enroll'}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {msg.quickAction && (
                          <button
                            type="button"
                            onClick={() => openPanel(msg.quickAction!.panel)}
                            className="mt-3 inline-flex items-center rounded-full bg-white text-black border border-black/20 px-3.5 py-1 text-[12.5px] hover:bg-black hover:text-white transition-colors cursor-pointer"
                          >
                            {msg.quickAction.label} &rarr;
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Chat input */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendAriaQuery(ariaInput);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={ariaInput}
                      onChange={(e) => setAriaInput(e.target.value)}
                      placeholder="Ask A.R.I.A (e.g., Reels banana hai, ya MCP seekhna hai)..."
                      aria-label="Ask A.R.I.A"
                      className="flex-1 rounded-full border border-black/20 bg-white px-4 py-2.5 text-[14px] text-black focus:outline-none focus:border-black"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-black text-white px-5 py-2.5 text-[14px] border-0 cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      Ask
                    </button>
                  </form>
                </div>
              )}

              {/* 2. AI LEARNING COURSES CATALOG */}
              {activePanel === 'courses' && (
                <div>
                  <div className="mb-5">
                    <h2
                      className="text-[28px] sm:text-[34px] tracking-tight leading-tight mb-1.5"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      AI Learning Courses
                    </h2>
                    <p className="text-[15px] text-black/65 leading-relaxed m-0">
                      {COURSES.length} practical Hinglish courses covering LLMs, Prompting, AI Coding, Video &amp; Agents.
                    </p>
                  </div>

                  {/* Mode Switcher Tabs */}
                  <div className="flex flex-wrap items-center gap-2 mb-5 pb-4 border-b border-black/10">
                    <button
                      type="button"
                      onClick={() => setCoursesTab('catalog')}
                      className={`rounded-full px-4 py-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer border ${
                        coursesTab === 'catalog'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/15 hover:bg-black/5'
                      }`}
                    >
                      All Courses ({COURSES.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoursesTab('paths')}
                      className={`rounded-full px-4 py-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer border ${
                        coursesTab === 'paths'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/15 hover:bg-black/5'
                      }`}
                    >
                      Learning Tracks ({LEARNING_PATHS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoursesTab('enrolled')}
                      className={`rounded-full px-4 py-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer border ${
                        coursesTab === 'enrolled'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/15 hover:bg-black/5'
                      }`}
                    >
                      My Learning ({enrolledIds.length})
                    </button>
                  </div>

                  {coursesTab === 'catalog' && (
                    <div>
                      <div className="flex flex-col sm:flex-row gap-2.5 mb-3">
                        <input
                          type="text"
                          value={courseSearch}
                          onChange={(e) => setCourseSearch(e.target.value)}
                          placeholder="Search courses, tools (e.g., MCP, Remotion, Prompting)..."
                          aria-label="Search AI courses"
                          className="flex-1 rounded-full border border-black/15 bg-white px-4 py-2 text-[14px] text-black focus:outline-none focus:border-black"
                        />
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {COURSE_LEVELS.map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setSelectedLevel(lvl)}
                              className={`rounded-full px-3 py-1.5 text-[12px] transition-colors cursor-pointer border ${
                                selectedLevel === lvl
                                  ? 'bg-black text-white border-black'
                                  : 'bg-transparent text-black/75 border-black/15 hover:border-black'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {COURSE_CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer border ${
                              selectedCategory === cat
                                ? 'bg-black text-white border-black'
                                : 'bg-black/[0.03] text-black/80 border-black/10 hover:bg-black/10'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      {filteredCourses.length === 0 ? (
                        <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-6 text-center">
                          <p className="text-[15px] text-black/70 mb-3">
                            No courses match that filter.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCategory('All');
                              setSelectedLevel('All');
                              setCourseSearch('');
                            }}
                            className="rounded-full bg-black text-white px-4 py-1.5 text-[13px] border-0 cursor-pointer hover:opacity-80"
                          >
                            Reset filters
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-3.5">
                          {filteredCourses.map((course) => {
                            const isExpanded = expandedCourseId === course.id;
                            const isEnrolled = enrolledIds.includes(course.id);

                            return (
                              <div
                                key={course.id}
                                className="rounded-2xl border border-black/12 bg-black/[0.02] p-4 sm:p-5 transition-colors hover:border-black/30"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-black/55">
                                    <span>{course.code}</span>
                                    <span>&middot;</span>
                                    <span>{course.category}</span>
                                    <span>&middot;</span>
                                    <span>{course.level}</span>
                                  </div>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] border ${
                                      course.access === 'Free'
                                        ? 'bg-white text-black border-black/20'
                                        : 'bg-black text-white border-black'
                                    }`}
                                  >
                                    {course.access}
                                  </span>
                                </div>

                                <h3
                                  className="text-[19px] sm:text-[21px] text-black leading-snug mb-1.5"
                                  style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                  {course.title}
                                </h3>

                                <p className="text-[14px] text-black/70 leading-relaxed mb-3">
                                  {course.summary}
                                </p>

                                <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                                  <span className="text-[12px] text-black/55 mr-1">
                                    {course.modulesCount} modules &middot; {course.duration} &middot;{' '}
                                    {course.language}
                                  </span>
                                  {course.tools.map((tool) => (
                                    <span
                                      key={tool}
                                      className="rounded-full bg-white border border-black/10 px-2.5 py-0.5 text-[11px] text-black/80"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => toggleEnroll(course.id)}
                                    className={`rounded-full px-4 py-1.5 text-[13px] transition-colors cursor-pointer border ${
                                      isEnrolled
                                        ? 'bg-white text-black border-black hover:bg-black/5'
                                        : 'bg-black text-white border-black hover:opacity-85'
                                    }`}
                                  >
                                    {isEnrolled ? 'Enrolled ✓' : 'Enroll now'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedCourseId(isExpanded ? null : course.id)
                                    }
                                    className="rounded-full px-4 py-1.5 text-[13px] bg-transparent text-black border border-black/15 hover:border-black transition-colors cursor-pointer"
                                  >
                                    {isExpanded ? 'Hide syllabus' : 'View syllabus'}
                                  </button>
                                </div>

                                {isExpanded && (
                                  <div className="mt-4 pt-4 border-t border-black/10">
                                    <div className="text-[11px] uppercase tracking-[0.12em] text-black/50 mb-2">
                                      Course Syllabus
                                    </div>
                                    <ol className="list-decimal list-inside space-y-1.5 text-[13.5px] text-black/80 m-0 p-0">
                                      {course.syllabus.map((topic) => (
                                        <li key={topic}>{topic}</li>
                                      ))}
                                    </ol>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {coursesTab === 'paths' && (
                    <div className="flex flex-col gap-4">
                      {LEARNING_PATHS.map((track) => {
                        const trackCourses = track.courseIds
                          .map((id) => COURSES.find((c) => c.id === id))
                          .filter((c): c is Course => Boolean(c));

                        return (
                          <div
                            key={track.id}
                            className="rounded-2xl border border-black/12 bg-black/[0.02] p-5"
                          >
                            <div className="text-[11px] tracking-[0.12em] text-black/50 mb-1">
                              {track.tag}
                            </div>
                            <h3
                              className="text-[20px] text-black mb-1.5"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {track.title}
                            </h3>
                            <p className="text-[14px] text-black/70 leading-relaxed mb-4">
                              {track.description}
                            </p>
                            <div className="flex flex-col gap-2 mb-4">
                              {trackCourses.map((c, i) => (
                                <div
                                  key={c.id}
                                  className="flex items-center justify-between gap-3 rounded-xl bg-white border border-black/10 px-3.5 py-2 text-[13.5px]"
                                >
                                  <span>
                                    <span className="text-black/45 mr-2">0{i + 1}.</span>
                                    {c.title}
                                  </span>
                                  <span className="text-[12px] text-black/55 whitespace-nowrap">
                                    {c.duration}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => enrollInTrack(track.courseIds)}
                              className="rounded-full bg-black text-white px-4 py-1.5 text-[13px] border-0 cursor-pointer hover:opacity-85 transition-opacity"
                            >
                              Enroll in full track ({trackCourses.length} courses)
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {coursesTab === 'enrolled' && (
                    <div>
                      {enrolledCourses.length === 0 ? (
                        <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-6 text-center">
                          <p className="text-[15px] text-black/70 mb-3">
                            Abhi koi course enroll nahi kiya hai.
                          </p>
                          <button
                            type="button"
                            onClick={() => setCoursesTab('catalog')}
                            className="rounded-full bg-black text-white px-4 py-1.5 text-[13px] border-0 cursor-pointer hover:opacity-85"
                          >
                            Browse AI courses
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4">
                          {enrolledCourses.map((course) => {
                            const doneCount = course.syllabus.filter(
                              (_, idx) => completedModules[`${course.id}:${idx}`]
                            ).length;
                            const pct = Math.round((doneCount / course.syllabus.length) * 100);

                            return (
                              <div
                                key={course.id}
                                className="rounded-2xl border border-black/12 bg-black/[0.02] p-5"
                              >
                                <div className="flex items-start justify-between gap-3 mb-2">
                                  <div>
                                    <div className="text-[11px] uppercase tracking-[0.1em] text-black/50 mb-0.5">
                                      {course.code} &middot; {course.level}
                                    </div>
                                    <h3
                                      className="text-[19px] text-black m-0"
                                      style={{ fontFamily: 'var(--font-heading)' }}
                                    >
                                      {course.title}
                                    </h3>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => toggleEnroll(course.id)}
                                    className="text-[12px] text-black/55 hover:text-black underline bg-transparent border-0 cursor-pointer p-0"
                                  >
                                    Remove
                                  </button>
                                </div>

                                <div className="flex items-center justify-between text-[12px] text-black/60 mb-1.5">
                                  <span>
                                    Progress: {doneCount}/{course.syllabus.length} lessons
                                  </span>
                                  <span>{pct}%</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden mb-3.5">
                                  <div
                                    className="h-full bg-black transition-all duration-300"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                  {course.syllabus.map((topic, idx) => {
                                    const checked = Boolean(
                                      completedModules[`${course.id}:${idx}`]
                                    );
                                    return (
                                      <label
                                        key={topic}
                                        className="flex items-center gap-2.5 rounded-xl bg-white border border-black/10 px-3 py-2 text-[13.5px] cursor-pointer hover:border-black/30"
                                      >
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => toggleModuleComplete(course.id, idx)}
                                          className="accent-black w-3.5 h-3.5 cursor-pointer"
                                        />
                                        <span
                                          className={
                                            checked ? 'line-through text-black/45' : 'text-black/85'
                                          }
                                        >
                                          {topic}
                                        </span>
                                      </label>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 3. PROMPT VAULT & COPYABLE TEMPLATES */}
              {activePanel === 'prompts' && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[34px] tracking-tight leading-tight mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Prompt Vault
                  </h2>
                  <p className="text-[15px] text-black/65 leading-relaxed mb-5">
                    Battle-tested Hinglish &amp; engineering prompt templates. Click copy and paste straight into Gemini or Claude.
                  </p>

                  <input
                    type="text"
                    value={promptSearch}
                    onChange={(e) => setPromptSearch(e.target.value)}
                    placeholder="Search prompts (Reels, YouTube, MCP, n8n, CLI)..."
                    aria-label="Search prompt templates"
                    className="w-full rounded-full border border-black/15 bg-white px-4 py-2 text-[14px] text-black focus:outline-none focus:border-black mb-3"
                  />

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {PROMPT_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPromptCategory(cat)}
                        className={`rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer border ${
                          promptCategory === cat
                            ? 'bg-black text-white border-black'
                            : 'bg-black/[0.03] text-black/80 border-black/10 hover:bg-black/10'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col gap-4">
                    {filteredPrompts.map((item) => {
                      const isCopied = copiedPromptId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-black/12 bg-black/[0.02] p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span className="text-[11px] uppercase tracking-[0.1em] text-black/55">
                              {item.category} &middot; {item.model}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyPrompt(item)}
                              className={`rounded-full px-3.5 py-1 text-[12px] transition-colors cursor-pointer border ${
                                isCopied
                                  ? 'bg-white text-black border-black'
                                  : 'bg-black text-white border-black hover:opacity-85'
                              }`}
                            >
                              {isCopied ? 'Copied ✓' : 'Copy prompt'}
                            </button>
                          </div>
                          <h3
                            className="text-[18px] text-black mb-1"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-[13.5px] text-black/65 mb-3">{item.description}</p>
                          <pre className="whitespace-pre-wrap break-words rounded-xl bg-white border border-black/10 p-3.5 text-[12.5px] leading-relaxed text-black/85 font-mono m-0">
                            {item.prompt}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. YOUTUBE & REELS SHOWCASE GRID */}
              {activePanel === 'videos' && (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                    <div>
                      <h2
                        className="text-[28px] sm:text-[34px] tracking-tight leading-tight mb-1.5"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Videos &amp; Reels Showcase
                      </h2>
                      <p className="text-[15px] text-black/65 leading-relaxed m-0">
                        Latest AI Creator Lab breakdowns, 9:16 Reels, aur deep-dive YouTube tutorials.
                      </p>
                    </div>
                    <a
                      href={YOUTUBE_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-black text-white px-4 py-1.5 text-[13px] no-underline hover:opacity-85 transition-opacity"
                    >
                      Open @jdreviewmobile &rarr;
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {(['All', '9:16 Reel / Short', 'YouTube Deep Dive'] as VideoFormat[]).map(
                      (fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setVideoFormat(fmt)}
                          className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer border ${
                            videoFormat === fmt
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-black/15 hover:bg-black/5'
                          }`}
                        >
                          {fmt}
                        </button>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredVideos.map((vid) => {
                      const isOpen = expandedVideoId === vid.id;
                      return (
                        <div
                          key={vid.id}
                          className="rounded-2xl border border-black/12 bg-black/[0.02] overflow-hidden flex flex-col justify-between"
                        >
                          <div>
                            <div
                              className={`relative h-32 bg-gradient-to-br ${vid.accent} p-4 flex flex-col justify-between text-white`}
                            >
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                                  {vid.format}
                                </span>
                                <span className="rounded-full bg-black/45 px-2 py-0.5 font-mono">
                                  {vid.duration}
                                </span>
                              </div>
                              <div className="text-[11px] uppercase tracking-[0.12em] text-white/75">
                                {vid.topic} &middot; AI Creator Lab
                              </div>
                            </div>

                            <div className="p-4">
                              <h3
                                className="text-[17px] text-black leading-snug mb-1.5"
                                style={{ fontFamily: 'var(--font-heading)' }}
                              >
                                {vid.title}
                              </h3>
                              <p className="text-[13.5px] text-black/70 leading-relaxed mb-3">
                                {vid.summary}
                              </p>

                              {isOpen && (
                                <ul className="list-disc list-inside space-y-1 text-[12.5px] text-black/80 bg-white rounded-xl border border-black/10 p-3 mb-3">
                                  {vid.takeaways.map((point) => (
                                    <li key={point}>{point}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>

                          <div className="px-4 pb-4 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setExpandedVideoId(isOpen ? null : vid.id)}
                              className="rounded-full px-3.5 py-1 text-[12.5px] bg-white text-black border border-black/15 hover:border-black transition-colors cursor-pointer"
                            >
                              {isOpen ? 'Hide notes' : 'Key takeaways'}
                            </button>
                            <a
                              href={YOUTUBE_CHANNEL_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[12.5px] text-black underline underline-offset-2 hover:opacity-60"
                            >
                              Watch on YouTube
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5. FREE AI RESOURCES, TOOLS DIRECTORY & STARTER KITS */}
              {activePanel === 'resources' && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[34px] tracking-tight leading-tight mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Free Resources &amp; Starter Kits
                  </h2>
                  <p className="text-[15px] text-black/65 leading-relaxed mb-5">
                    Ready-to-download cheat sheets, MCP configs, n8n templates, aur curated AI tools directory.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-black/10">
                    <button
                      type="button"
                      onClick={() => setResourcesTab('kits')}
                      className={`rounded-full px-4 py-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer border ${
                        resourcesTab === 'kits'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/15 hover:bg-black/5'
                      }`}
                    >
                      Starter Kits ({STARTER_KITS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setResourcesTab('tools')}
                      className={`rounded-full px-4 py-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer border ${
                        resourcesTab === 'tools'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/15 hover:bg-black/5'
                      }`}
                    >
                      AI Tools Directory ({TOOLS_DIRECTORY.length})
                    </button>
                  </div>

                  {resourcesTab === 'kits' && (
                    <div className="flex flex-col gap-3.5">
                      {STARTER_KITS.map((kit) => {
                        const isPreview = previewKitId === kit.id;
                        const isDownloaded = downloadedKitId === kit.id;
                        return (
                          <div
                            key={kit.id}
                            className="rounded-2xl border border-black/12 bg-black/[0.02] p-4 sm:p-5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-[11px] uppercase tracking-[0.1em] text-black/50">
                                {kit.format} &middot; Free Download
                              </span>
                              <span className="text-[11px] font-mono text-black/45">
                                {kit.filename}
                              </span>
                            </div>
                            <h3
                              className="text-[18px] text-black mb-1"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {kit.title}
                            </h3>
                            <p className="text-[13.5px] text-black/70 mb-3.5">{kit.description}</p>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => handleDownloadKit(kit)}
                                className="rounded-full bg-black text-white px-4 py-1.5 text-[12.5px] border-0 cursor-pointer hover:opacity-85 transition-opacity"
                              >
                                {isDownloaded ? 'Downloaded ✓' : 'Download file'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setPreviewKitId(isPreview ? null : kit.id)}
                                className="rounded-full bg-white text-black border border-black/15 px-4 py-1.5 text-[12.5px] hover:border-black transition-colors cursor-pointer"
                              >
                                {isPreview ? 'Hide preview' : 'Preview contents'}
                              </button>
                            </div>
                            {isPreview && (
                              <pre className="mt-3.5 whitespace-pre-wrap break-words rounded-xl bg-white border border-black/10 p-3.5 text-[12px] leading-relaxed text-black/85 font-mono m-0">
                                {kit.content}
                              </pre>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {resourcesTab === 'tools' && (
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {(['All', 'Free', 'Freemium', 'Open Source'] as ResourcePricing[]).map(
                          (price) => (
                            <button
                              key={price}
                              type="button"
                              onClick={() => setToolPricing(price)}
                              className={`rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer border ${
                                toolPricing === price
                                  ? 'bg-black text-white border-black'
                                  : 'bg-black/[0.03] text-black/80 border-black/10 hover:bg-black/10'
                              }`}
                            >
                              {price}
                            </button>
                          )
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filteredTools.map((tool) => (
                          <div
                            key={tool.id}
                            className="rounded-2xl border border-black/12 bg-black/[0.02] p-4"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-[11px] uppercase tracking-[0.1em] text-black/50">
                                {tool.category}
                              </span>
                              <span className="rounded-full bg-white border border-black/15 px-2.5 py-0.5 text-[11px]">
                                {tool.pricing}
                              </span>
                            </div>
                            <div
                              className="text-[17px] text-black mb-1"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {tool.name}
                            </div>
                            <p className="text-[13px] text-black/70 leading-relaxed m-0">
                              {tool.useCase}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 6. COMMUNITY, WAITLIST & NEWSLETTER SIGNUP */}
              {activePanel === 'community' && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[32px] tracking-tight leading-tight mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Community &amp; Weekly Digest
                  </h2>
                  <p className="text-[15px] text-black/65 leading-relaxed mb-6">
                    AI Creator Lab builders aur creators ke saath judo—har week naye AI workflows, prompts, aur early course drops.
                  </p>

                  {/* Newsletter Signup */}
                  <div className="rounded-2xl border border-black/15 bg-black/[0.02] p-5 mb-5">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-black/50 mb-1">
                      FREE WEEKLY NEWSLETTER
                    </div>
                    <h3
                      className="text-[19px] text-black mb-3"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      AI Creator Digest (Hinglish)
                    </h3>

                    {digestSubscribed ? (
                      <div className="rounded-xl bg-white border border-black/15 p-4">
                        <p
                          className="text-[16px] text-black mb-1"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          You&apos;re on the list!
                        </p>
                        <p className="text-[13.5px] text-black/70 m-0">
                          Welcome, {digestName}. Next {digestTrack} issue will land at {digestEmail}.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleDigestSubmit} className="flex flex-col gap-3">
                        <input
                          type="text"
                          required
                          value={digestName}
                          onChange={(e) => setDigestName(e.target.value)}
                          placeholder="Your name"
                          aria-label="Newsletter name"
                          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2 text-[14px] text-black focus:outline-none focus:border-black"
                        />
                        <input
                          type="email"
                          required
                          value={digestEmail}
                          onChange={(e) => setDigestEmail(e.target.value)}
                          placeholder="you@domain.com"
                          aria-label="Newsletter email"
                          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2 text-[14px] text-black focus:outline-none focus:border-black"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {['AI Creators', 'Vibe Coders', 'Automation Builders'].map((track) => (
                            <button
                              key={track}
                              type="button"
                              onClick={() => setDigestTrack(track)}
                              className={`rounded-full px-3 py-1 text-[12px] cursor-pointer border transition-colors ${
                                digestTrack === track
                                  ? 'bg-black text-white border-black'
                                  : 'bg-white text-black border-black/15 hover:border-black'
                              }`}
                            >
                              {track}
                            </button>
                          ))}
                        </div>
                        <button
                          type="submit"
                          className="mt-1 rounded-full bg-black text-white px-5 py-2 text-[14px] border-0 cursor-pointer hover:opacity-85 transition-opacity"
                        >
                          Join free digest
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Community Channels */}
                  <div className="flex flex-col gap-3">
                    <div className="rounded-2xl border border-black/12 bg-white p-4 flex items-center justify-between gap-3">
                      <div>
                        <div
                          className="text-[16px] text-black"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          YouTube — @jdreviewmobile
                        </div>
                        <div className="text-[13px] text-black/60">
                          Tech reviews, AI tutorials &amp; live builds
                        </div>
                      </div>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-black text-white px-3.5 py-1.5 text-[12.5px] no-underline hover:opacity-85 shrink-0"
                      >
                        Subscribe
                      </a>
                    </div>

                    {[
                      {
                        id: 'whatsapp-circle',
                        title: 'WhatsApp Creator Broadcast',
                        desc: 'Instant alerts for new Hinglish AI tools & prompt drops',
                      },
                      {
                        id: 'telegram-builders',
                        title: 'Telegram Builders Group',
                        desc: 'Share workflows, MCP configs & get feedback from peers',
                      },
                    ].map((ch) => {
                      const joined = Boolean(joinedChannels[ch.id]);
                      return (
                        <div
                          key={ch.id}
                          className="rounded-2xl border border-black/12 bg-white p-4 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div
                              className="text-[16px] text-black"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {ch.title}
                            </div>
                            <div className="text-[13px] text-black/60">{ch.desc}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setJoinedChannels((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
                            }
                            className={`rounded-full px-3.5 py-1.5 text-[12.5px] shrink-0 cursor-pointer border transition-colors ${
                              joined
                                ? 'bg-white text-black border-black'
                                : 'bg-black text-white border-black hover:opacity-85'
                            }`}
                          >
                            {joined ? 'Waitlist Joined ✓' : 'Join waitlist'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 7. CONTACT / PITCH / HELLO FORM */}
              {isContactMode && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[32px] tracking-tight leading-tight mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {contactHeading}
                  </h2>
                  <p className="text-[15px] text-black/70 leading-relaxed mb-6">
                    Direct line to AI Creator Lab. Share what you&apos;re working on and we&apos;ll reply fast.
                  </p>

                  {formSubmitted ? (
                    <div className="rounded-2xl border border-black/15 bg-black/[0.03] p-5">
                      <p
                        className="text-[18px] mb-1"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Message received.
                      </p>
                      <p className="text-[14px] text-black/70 mb-4">
                        Thanks, {formName}. We&apos;ll follow up at {formEmail}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFormName('');
                          setFormEmail('');
                          setFormMessage('');
                          setFormSubmitted(false);
                        }}
                        className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] px-4 py-1.5 hover:opacity-80 transition-opacity cursor-pointer border-0"
                      >
                        Send another note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                      <div>
                        <label htmlFor="acl-name" className="block text-[13px] text-black/70 mb-1">
                          Your name
                        </label>
                        <input
                          id="acl-name"
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="JD Butiya"
                          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-[15px] text-black focus:outline-none focus:border-black"
                        />
                      </div>
                      <div>
                        <label htmlFor="acl-email" className="block text-[13px] text-black/70 mb-1">
                          Email
                        </label>
                        <input
                          id="acl-email"
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-[15px] text-black focus:outline-none focus:border-black"
                        />
                      </div>
                      <div>
                        <label htmlFor="acl-msg" className="block text-[13px] text-black/70 mb-1">
                          Message
                        </label>
                        <textarea
                          id="acl-msg"
                          rows={4}
                          required
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder={contactPlaceholder}
                          className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-[15px] text-black focus:outline-none focus:border-black resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="mt-1 inline-flex items-center justify-center bg-black text-white rounded-full text-[15px] px-5 py-2.5 hover:opacity-85 transition-opacity cursor-pointer border-0"
                      >
                        Send message
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* 8. LABS & STUDIO EDITORIAL PANELS */}
              {(activePanel === 'labs' || activePanel === 'studio') && (
                <div>
                  <h2
                    className="text-[28px] sm:text-[32px] tracking-tight leading-tight mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {SECTION_CONTENT[activePanel].heading}
                  </h2>
                  <p className="text-[15px] text-black/70 leading-relaxed mb-6">
                    {SECTION_CONTENT[activePanel].lead}
                  </p>
                  <div className="flex flex-col gap-4">
                    {SECTION_CONTENT[activePanel].items.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-black/10 bg-black/[0.02] p-4"
                      >
                        <div className="text-[11px] tracking-[0.12em] text-black/45 mb-1">
                          {item.tag}
                        </div>
                        <div
                          className="text-[17px] text-black mb-1"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {item.title}
                        </div>
                        <p className="text-[14px] text-black/70 leading-relaxed m-0">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-6 mt-8 border-t border-black/10 flex items-center justify-between text-[13px] text-black/60">
              <span>{CONTACT_EMAIL}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="underline underline-offset-2 text-black hover:opacity-60 transition-opacity bg-transparent border-0 cursor-pointer p-0"
              >
                {copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
