// All facts on this site come from the verified resume sources
// (jobright-autoapply/resume-src/base.yaml + experience.md). Do not add numbers that aren't there.
import wondertaleIcon from "./assets/apps/wondertale.jpg";
import toppingmateIcon from "./assets/apps/toppingmate.jpg";
import awardYhack from "./assets/awards/BYU ACM.jpg";
import awardPma from "./assets/awards/BYU PMA.jpg";
import awardJustBuild from "./assets/awards/Justbuilding.jpg";
import awardUtah from "./assets/awards/utah-tech-week-hackathon.jpg";
import awardUsu from "./assets/awards/USU_Hackathon.jpg";
import awardCampus from "./assets/awards/campus-copilot.jpg";

export const PROFILE = {
  name: "Jonghyuk Lee",
  nickname: "Jason",
  role: "Full Stack Engineer",
  location: "Lehi, UT",
  email: "whdgur826333@gmail.com",
  linkedin: "https://www.linkedin.com/in/jason-jonghyuk/",
  github: "https://github.com/Jasonlee8263",
  resume: "/Jonghyuk_Lee_Resume.pdf",
  intro:
    "I build products end to end: React and React Native front ends, Python and Node back ends, and the AWS pipelines behind them. Today I'm an AI Engineer at Pattern. On my own, I've shipped two apps to the App Store and Google Play.",
};

export const STATS = [
  { value: "2", label: "apps shipped solo to the App Store & Google Play" },
  { value: "6×", label: "hackathon 1st place" },
  { value: "100+", label: "brands run through pipelines I built at Pattern" },
  { value: "~10K", label: "TikTok videos analyzed per weekly batch, 24h+ → ~4–5h" },
];

// `**text**` renders as emphasis.
export const EXPERIENCE = [
  {
    company: "Pattern",
    location: "Lehi, UT",
    roles: [
      {
        title: "AI Engineer",
        period: "Dec 2025 – Present",
        bullets: [
          "Built the LLM generation steps of a team **Airflow** pipeline (**Python**) triggered by API: product-page copy, image-stack overlay text and placement, selection from **90+** templates, and image ordering in a pipeline using **Gemini** image generation; cut creation from days to **under an hour**.",
          "On a team project, built the brand-onboarding **Airflow** DAG and master catalog on **AWS RDS** (**100K+** listings) fed by scraped Amazon and D2C data plus Keepa matching, cutting onboarding from **~6 months** to **~1 day** for **100+** brands.",
          "Eliminated empty LLM extractions on scraped pages (**~15–20% → 0%**) by segmenting raw HTML into sections before extraction; developed style-guide (colors, fonts) and brand-book (identity, tone) extraction from D2C sites.",
          "Migrated an **Airflow 3** application on **ECS** from a shared account to dedicated dev and prod **AWS** accounts with **Terraform** (ECR, SSM secrets, S3, CI/CD).",
          "Built and deployed an audience-insights workflow on **Temporal** that combines TikTok video analysis with **Snowflake** data to identify each product's target customers; ran for **100+** brands.",
        ],
      },
      {
        title: "AI Engineering Intern",
        period: "Feb 2025 – Dec 2025",
        bullets: [
          "Cut a weekly TikTok video-analysis batch (**~10K** videos) from **24+ hours** to **~4–5 hours** by adding autoscaling (**~2 → up to 50** workers) to the **Celery** worker service on **AWS ECS** that **Airflow** fans out to via **SQS**, plus dedup caching (**~20–30%** skipped), download retries, and Slack failure alerts.",
          "Built GMV and units-sold matching from the TikTok API onto the team multimodal pipeline that extracts creator, product, and setting attributes (scene-change keyframes sent in **6**-frame sheets per GPT vision call, transcripts) into **DynamoDB**, with raw video in **S3** and similar-video search on **Pinecone**.",
          "Built an LLM pre-production tool that turns product data into audiences, hooks, scripts, and voice-overs, saving the creative team **35%** of pre-production time.",
        ],
      },
    ],
    stack: ["Python", "Airflow", "Temporal", "Celery", "AWS ECS", "SQS", "RDS", "DynamoDB", "Terraform", "Snowflake"],
  },
  {
    company: "iLabz",
    location: "Provo, UT",
    roles: [
      {
        title: "Software Engineer",
        period: "Aug 2023 – Feb 2025",
        bullets: [
          "Decreased redundant API calls by **30%** and cut page load by **~1s**, lowering server costs and improving UX (**React.js**).",
          "Resolved **60+** compatibility/performance issues from a **Vue.js** upgrade, driving **~20%** additional load-time reduction.",
          "Used **WebSockets** to build a real-time trading system where users initiate and accept trade requests.",
        ],
      },
    ],
    stack: ["React", "Vue.js", "WebSocket"],
  },
  {
    company: "Glod-AI",
    location: "Provo, UT",
    roles: [
      {
        title: "Full Stack Software Engineer",
        period: "Jun 2024 – Aug 2024",
        bullets: [
          "Reduced media processing time by **28%** by integrating OpenAI text-to-audio and dubbing APIs, building a video-merging API with **Python** and **FastAPI**, and developing a **REST API** for content delivery and management.",
          "Raised subtitle accuracy by **34%** with a customizable review page in **Next.js** and a subtitle API built on OpenAI audio-to-text.",
          "Cut API testing costs by **92%** with efficient test functions, end-to-end testing, and critical bug fixes in **Python**.",
        ],
      },
    ],
    stack: ["Python", "FastAPI", "Next.js", "OpenAI API"],
  },
];

export const FEATURED = [
  {
    name: "WonderTale",
    tagline: "AI interactive storybook app",
    icon: wondertaleIcon,
    period: "2025 – Present",
    badges: ["Solo", "130+ users"],
    description:
      "An interactive storybook where kids steer the story with their voice, in Korean, English, and Spanish.",
    bullets: [
      "Per-scene **multimodal** pipeline: **LLM** scene text passes moderation and a fail-closed child-safety check, then illustration and narration generate at once (with a backup TTS provider).",
      "**Speech-to-text** turns kids' spoken answers into the next story choice.",
    ],
    stack: ["React Native", "Expo", "FastAPI", "Supabase", "OpenAI", "RevenueCat"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6752371661" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.dreamoa.wondertale" },
    ],
  },
  {
    name: "ToppingMate",
    tagline: "Baby meal planner app · launched in Korea",
    icon: toppingmateIcon,
    period: "2026 – Present",
    badges: ["Solo", "350+ users", "223 peak MAU"],
    description:
      "A weekly meal planner for parents starting their baby on solid food.",
    bullets: [
      "Constraint-based plan engine (no repeats, iron targets, food-pairing rules, allergen introduction order) on a 44-ingredient, 14-allergen knowledge base, covered by **700+** unit tests.",
      "Apple/Google sign-in, RevenueCat subscriptions with a free trial, PostHog, Sentry, OTA updates, and fastlane store automation.",
    ],
    stack: ["TypeScript", "React Native", "Expo", "Zustand", "Supabase", "Vitest"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6790677132" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.toppingmate.app" },
    ],
  },
];

export const PROJECTS = [
  {
    name: "Brickspell",
    tagline: "New builds from the brick sets you already own",
    period: "2026",
    badges: ["Solo"],
    description:
      "Type a prompt and get a buildable model that uses only the parts in your sets, with step-by-step instructions.",
    bullets: [
      "LLM planner turns the prompt into a JSON shape spec; a deterministic generator places bricks under real set-inventory constraints.",
      "Deterministic validator checks connectivity, collisions, inventory, stability, and build order; LDraw export and a three.js viewer.",
    ],
    stack: ["FastAPI", "NumPy", "Next.js", "three.js", "Supabase", "Docker"],
    links: [{ label: "brickspell.com", href: "https://brickspell.com" }],
  },
  {
    name: "Automated Video Pipeline",
    tagline: "End-to-end YouTube production",
    period: "2026",
    badges: ["Solo", "~2.24M views"],
    description:
      "A pipeline that takes a video from topic to scheduled upload, with roughly 2.24M total views and a top video near 580K.",
    bullets: [
      "Topic discovery → LLM script with a fact-check pass → TTS → word-level subtitles → image generation → render → YouTube API upload and scheduling.",
      "Resumable pipeline state, title/thumbnail A/B tests, and pytest coverage.",
    ],
    stack: ["Python", "Pydantic", "WhisperX", "ffmpeg", "YouTube Data API", "pytest"],
    links: [],
  },
  {
    name: "Find My Housing",
    tagline: "Map-based student housing search",
    period: "2024",
    badges: ["Team", "2,000+ users"],
    description:
      "A Zillow-style map of student housing with rents and listing details.",
    bullets: [
      "Built the map search and review pages in **React** with **Google Maps**: markers synced to search filters, listing detail views, and mobile-responsive layouts.",
    ],
    stack: ["React", "Vite", "Google Maps", "Tailwind CSS"],
    links: [],
  },
];

export const HACKATHONS = [
  {
    event: "BYU Homecoming Hackathon",
    year: "2025",
    result: "Grand Prize",
    project: "Campus Copilot",
    description:
      "AI study assistant. I built lecture upload → transcription → summary → auto-graded quizzes, same-class student matching and study groups, auth, and course management.",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
    image: awardCampus,
    imagePosition: "center 62%",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7385888051715063808/",
  },
  {
    event: "USU Hackathon · AI/ML track",
    year: "2025",
    result: "1st place · 680+ participants",
    project: "StoryWonder",
    description: "Voice-driven, real-time interactive story engine with personalized video.",
    image: awardUsu,
    link: "https://www.linkedin.com/posts/jason-jonghyuk_ai-machinelearning-hackathon-activity-7302401867467108352-tnKE",
  },
  {
    event: "Utah Tech Week AI Hackathon",
    year: "2025",
    result: "1st of 186 teams",
    project: "TED the Bear",
    description:
      "Emotion-aware AI companion. I built emotion recognition (YOLO + DeepFace, FastAPI), speech-to-text, and Wav2Lip lip-sync, plus the React counseling UI with live webcam and a mood chart.",
    stack: ["React", "FastAPI", "DeepFace", "Supabase"],
    image: awardUtah,
    link: "https://www.linkedin.com/posts/brightlightkim_2025-utah-ai-hackathon-winner-1st-place-activity-7291711965016530945-kD8Z",
  },
  {
    event: "JustBuild Hackathon",
    year: "2024",
    result: "1st place",
    project: "AI Roof & Solar Analyzer",
    description:
      "24-hour build: Google Maps imagery + ML to detect roof damage, estimate repair cost, and assess solar potential, with a PDF report.",
    image: awardJustBuild,
    link: "https://www.linkedin.com/posts/jason-jonghyuk_hackathon-ai-innovation-activity-7272000942898573312-c4gB",
  },
  {
    event: "BYU PMA Hackathon",
    year: "2024",
    result: "1st place",
    project: "Skill Gap Analyzer",
    description:
      "Career-path aptitude quiz that charts fit and skill gaps on a radar chart, then matches users with a coach.",
    image: awardPma,
    link: "https://www.linkedin.com/posts/jason-jonghyuk_hackathon-skillgapanalyzer-careergrowth-activity-7264450034392281088-uBBo",
  },
  {
    event: "BYU ACM YHack",
    year: "2024",
    result: "1st place",
    project: "Swift Shorts",
    description: "Finds the most engaging moments in a long video and auto-generates three shorts.",
    image: awardYhack,
    link: "https://www.linkedin.com/posts/jason-jonghyuk_im-thrilled-to-announce-that-our-team-emerged-activity-7175737182949654529-1b6X",
  },
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C++"] },
  { group: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Expo", "Vue.js", "Tailwind CSS"] },
  { group: "Backend & Data", items: ["FastAPI", "Node.js", "Express", "PostgreSQL", "Supabase", "MySQL", "MongoDB", "Redis", "Snowflake"] },
  { group: "Cloud & Pipelines", items: ["AWS (ECS, ECR, S3, RDS, DynamoDB, Lambda, SQS, EC2, SSM)", "Terraform", "Docker", "Airflow", "Temporal", "Celery", "GitHub Actions"] },
  { group: "AI", items: ["LLM pipelines", "Vision & speech-to-text", "TTS", "Pinecone", "scikit-learn"] },
  { group: "Testing", items: ["pytest", "Jest", "Vitest"] },
];

export const EDUCATION = {
  school: "Brigham Young University",
  degree: "B.S. in Computer Science",
  period: "Graduated Dec 2025",
  notes: ["Tech President, Korean Business Student Association", "Member, BYU ACM"],
};

// Smaller solo builds (facts from the GitHub repo survey; no usage numbers are verified, so none are shown).
export const ARCHIVE = [
  {
    name: "Classync",
    year: "2025",
    kind: "AI SaaS",
    description:
      "Upload or record a lecture and get a transcript, summary, quizzes, and exam-prep questions, with usage limits and subscriptions.",
    stack: ["Next.js", "TypeScript", "Supabase", "Groq Whisper", "OpenAI", "Upstash", "Paddle"],
  },
  {
    name: "RedactShield",
    year: "2025",
    kind: "Desktop app",
    description:
      "On-device PII redaction for legal documents (PDF, images, Excel) in Korean and English. Nothing leaves the machine.",
    stack: ["Electron", "React", "Python", "Presidio", "spaCy", "Tesseract OCR"],
  },
  {
    name: "Netwise",
    year: "2025",
    kind: "Semantic search",
    description:
      "Upload your LinkedIn connections and search your 1st and 2nd-degree network in plain English with embeddings.",
    stack: ["Next.js", "Supabase", "pgvector", "OpenAI Embeddings", "Python"],
  },
  {
    name: "Crypto Strategy Backtester",
    year: "2025–26",
    kind: "Quant tooling",
    description:
      "Backtests six Bitcoin strategies with fees and slippage, then runs the winner as a paper-trading bot on a GitHub Actions schedule.",
    stack: ["Python", "pandas", "ccxt", "GitHub Actions"],
  },
  {
    name: "Mobile QA Agent Skill",
    year: "2026",
    kind: "Dev tooling",
    description:
      "Lets a coding agent QA an Expo app on the iOS simulator through Appium: YAML regression scenarios, live exploratory runs, screenshot reports. Used on both of my shipped apps.",
    stack: ["Node.js", "Appium", "Expo", "iOS Simulator"],
  },
];
