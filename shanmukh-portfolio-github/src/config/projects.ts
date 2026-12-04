import type { CuratedProject, DisciplineItem } from "@/types/portfolio";

export const disciplines: DisciplineItem[] = [
  {
    id: "ai-filmmaking",
    number: "01",
    title: "AI Filmmaking & Cinematic Content",
    summary:
      "Directing narrative shorts, visual concepts, and cinematic sequences driven by generative pipelines and directorial framing.",
    focus: ["Storyboarding", "Pacing & Direction", "Generative Cinema"],
  },
  {
    id: "ai-vfx",
    number: "02",
    title: "AI VFX & Visual Effects",
    summary:
      "Blending synthetic environments, style transfers, and visual compositing to achieve cinematic scale without traditional bottlenecks.",
    focus: ["Visual Compositing", "Atmospheric FX", "Look Development"],
  },
  {
    id: "ai-video-image",
    number: "03",
    title: "AI Video and Image Generation",
    summary:
      "Crafting consistent visual worlds, commercials, and editorial stills through structured prompting and multimodal workflows.",
    focus: ["Prompt Architecture", "Visual Consistency", "Art Direction"],
  },
  {
    id: "ai-character-design",
    number: "04",
    title: "AI Character Design",
    summary:
      "Designing expressive, repeatable digital characters with cohesive silhouettes, lighting, and narrative presence across scenes.",
    focus: ["Character Sheets", "Identity Lock", "Expressive Framing"],
  },
  {
    id: "ai-automation-agents",
    number: "05",
    title: "AI Automation & AI Agents",
    summary:
      "Engineering agentic workflows and browser/API automations that connect language models with real-world operational tools.",
    focus: ["n8n Workflows", "Voice & Task Agents", "Playwright Automation"],
  },
  {
    id: "web-development",
    number: "06",
    title: "Web Development",
    summary:
      "Building responsive, high-performance web applications and interactive digital experiences with modern TypeScript stacks.",
    focus: ["Next.js & React", "TypeScript", "Interactive UI"],
  },
  {
    id: "creative-technology",
    number: "07",
    title: "Creative Technology",
    summary:
      "Uniting WebGL, motion design, generative media, and software architecture into memorable interactive mediums.",
    focus: ["Three.js & R3F", "Motion Systems", "Multimodal R&D"],
  },
  {
    id: "ai-education",
    number: "08",
    title: "AI Education & Training",
    summary:
      "Teaching students, creators, and professionals how to apply modern AI tools in practical, creative, and technical workflows.",
    focus: ["Hands-On Workshops", "KidLearners", "Creator Training"],
  },
];

export const curatedProjects: CuratedProject[] = [
  {
    id: "telangana-bhu-bharati-ec-automation",
    title: "Telangana Bhu Bharati EC Automation",
    category: "Workflow Automation",
    kind: "Automation",
    description:
      "Automated workflows for Encumbrance Certificate-related operations using TypeScript, Node.js, Axios, and Playwright to streamline repetitive browser and data interactions.",
    stack: ["TypeScript", "Node.js", "Axios", "Playwright"],
    featured: true,
    accent: "royal",
  },
  {
    id: "kidlearners",
    title: "KidLearners",
    category: "AI Education Initiative",
    kind: "Education",
    description:
      "An education-focused initiative designed to introduce school students to artificial intelligence and emerging technologies through practical, hands-on learning experiences.",
    stack: ["AI Literacy", "Curriculum Design", "Interactive Learning"],
    featured: true,
    accent: "hyacinth",
  },
  {
    id: "shanmukh-ai-film-makers",
    title: "Shanmukh AI Film Makers",
    category: "AI Filmmaking & Training",
    kind: "Brand & Initiative",
    description:
      "An AI filmmaking and creative education brand focused on AI-powered visual storytelling and practical training across video generation, character design, VFX, and creative automation.",
    stack: ["AI Filmmaking", "AI VFX", "Character Design", "Creative Automation"],
    featured: true,
    accent: "royal",
  },
  {
    id: "ai-voice-agent-automation",
    title: "AI Voice Agent & Automation",
    category: "AI Agents & Orchestration",
    kind: "AI Agent",
    description:
      "Experimental appointment automation and AI agent workflows integrating n8n orchestration, Gemini reasoning, and Google Calendar scheduling.",
    stack: ["n8n", "Gemini", "Google Calendar", "AI Agents"],
    featured: true,
    accent: "hyacinth",
  },
  {
    id: "facefate",
    title: "FaceFate",
    category: "AI Web Application",
    kind: "AI Web App",
    description:
      "An AI-powered web application developed using Flask and Gemini to deliver interactive multimodal analysis through a web interface.",
    stack: ["Python", "Flask", "Gemini"],
    featured: true,
    accent: "royal",
  },
  {
    id: "phishing-url-detection",
    title: "Phishing URL Detection",
    category: "Applied Machine Learning",
    kind: "Machine Learning",
    description:
      "A machine learning project focused on extracting structural URL features and identifying potentially malicious phishing links.",
    stack: ["Python", "Machine Learning", "Classification"],
    featured: false,
    accent: "hyacinth",
  },
  {
    id: "bitcoin-price-prediction",
    title: "Bitcoin Price Prediction",
    category: "Deep Learning Experiment",
    kind: "Machine Learning",
    description:
      "An experimental time-series machine learning project exploring sequential trend modeling using Long Short-Term Memory (LSTM) networks.",
    stack: ["Python", "LSTM", "Time-Series"],
    featured: false,
    accent: "royal",
  },
  {
    id: "web-development-projects",
    title: "Web Development Projects",
    category: "Frontend & Full-Stack",
    kind: "Web Engineering",
    description:
      "Various frontend and full-stack web experiments crafted with Next.js, React, TypeScript, Node.js, and Firebase.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Firebase"],
    featured: true,
    accent: "hyacinth",
  },
];

export const skillCategories = [
  {
    title: "Artificial Intelligence & Generative Media",
    items: [
      "Artificial Intelligence",
      "Generative AI",
      "AI Filmmaking",
      "AI Video Generation",
      "AI Image Generation",
      "AI VFX",
      "AI Character Design",
      "Prompt Engineering",
    ],
  },
  {
    title: "Automation & AI Agents",
    items: ["AI Agents", "Workflow Automation", "n8n", "Playwright", "API Integration"],
  },
  {
    title: "Software & Web Engineering",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Firebase",
      "Web Application Development",
    ],
  },
];

export const journeyMilestones = [
  {
    phase: "Foundation & Engineering",
    title: "Software, Web & Applied Machine Learning",
    description:
      "Built core foundations across Python, JavaScript, TypeScript, React, Next.js, Node.js, and Firebase while experimenting with machine learning projects including Phishing URL Detection, Bitcoin Price Prediction (LSTM), and Flask + Gemini applications like FaceFate.",
  },
  {
    phase: "Automation & Agents",
    title: "Workflow Automation & Agentic Systems",
    description:
      "Combined APIs, headless browsers, and LLM reasoning to create practical automations such as Telangana Bhu Bharati EC Automation (TypeScript, Node.js, Axios, Playwright) and experimental AI Voice Agent & Automation workflows using n8n, Gemini, and Google Calendar.",
  },
  {
    phase: "Director's Lens",
    title: "Shanmukh AI Film Makers",
    description:
      "Established Shanmukh AI Film Makers to explore AI-powered visual storytelling and deliver practical training in AI filmmaking, video generation, image generation, character design, visual effects, and creative automation.",
  },
  {
    phase: "Next-Gen Education",
    title: "KidLearners & AI Literacy",
    description:
      "Building KidLearners, an education-focused initiative introducing school students to artificial intelligence and emerging technologies through structured, hands-on learning experiences.",
  },
];

export const videoCategories = [
  "All",
  "AI Films",
  "AI Commercials",
  "AI VFX",
  "AI Character Videos",
  "AI UGC",
  "Experiments",
  "Educational Content",
] as const;
