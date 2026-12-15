export const profile = {
  name: "Sameer Feroz",
  role: "Machine Learning Engineer",
  focus: "AI and LLM Applications",
  location: "Pakistan",
  email: "ferozsameer07@gmail.com",
  phone: "+92 313 268 8912",
  phoneHref: "tel:+923132688912",
  github: "https://github.com/SameerFeroz663",
  githubLabel: "github.com/SameerFeroz663",
  linkedin: "https://www.linkedin.com/in/sameer-feroz-535365255/",
  linkedinLabel: "linkedin.com/in/sameer-feroz",
  resume: "/Sameer_Feroz_ML_Engineer_Resume.pdf",
};

export const experience = [
  {
    role: "Full-Stack and AI Engineer",
    company: "Teksyo",
    period: "Jan 2026 — Present",
    points: [
      "Built a bilingual, multi-tenant RAG chatbot using the OpenAI Responses API and vector search, giving employees context-aware answers from benefits documents.",
      "Developing an agentic AI assistant for a podcast client: a Node.js MCP connector server that lets an LLM handle guest research, prep packs, Brevo newsletter drafts, Google Sheets tracking and sponsor reports, with human approval before publishing.",
      "Integrated OpenAI and DeepL into production apps, including multilingual i18n for the Chase Health Co. virtual health platform.",
      "Build Next.js and Node.js apps across concurrent client projects (Stripe, Twilio, HubSpot, BoldSign, MLS APIs) and manage deployments on DigitalOcean, Nginx, PM2, Cloudflare and Vercel.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Saus International",
    period: "Sep 2024 — Jan 2026",
    points: [
      "Built data ingestion and automation workflows for listing data from Realtor.com and MLS feeds.",
      "Designed PostgreSQL schemas and wrote optimized queries for high-traffic workloads.",
      "Developed React and TypeScript frontends with JWT authentication and role-based access control.",
      "Delivered SaaS features including subscription billing, multi-tenant user management, admin dashboards and BoldSign document-signing automation.",
    ],
  },
];

export const skills = [
  {
    group: "Machine Learning & Deep Learning",
    items: [
      "PyTorch", "TensorFlow", "Keras", "scikit-learn", "OpenCV", "Neural Networks (MLP, CNN)",
      "Transfer Learning (ResNet18, MobileNetV2)", "Computer Vision", "Regression", "Classification",
      "Data Preprocessing", "Model Evaluation", "Google Colab",
    ],
  },
  {
    group: "LLMs & Generative AI",
    items: [
      "OpenAI API (Responses API)", "RAG", "Vector Search", "LangChain", "Agentic AI",
      "AI Agents", "Tool Calling", "Model Context Protocol (MCP)", "Prompt Engineering",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL"],
  },
  {
    group: "Backend & Data",
    items: [
      "FastAPI", "Flask", "Node.js", "Express.js", "REST APIs", "GraphQL (basics)","PostgreSQL",
      "Supabase", "MongoDB", "Prisma ORM",
    ],
  },
  {
    group: "Frontend & Cloud",
    items: [
      "React", "Next.js", "Tailwind CSS", "Ubuntu Server", "DigitalOcean", "Vercel",
      "Railway", "PM2", "Nginx", "Cloudflare", "Git",
    ],
  },
  {
    group: "Integrations",
    items: [
      "Stripe", "Twilio", "HubSpot", "BoldSign", "DeepL", "LibreTranslate",
      "MLS & Realtor.com APIs",
    ],
  },
];

export const currentProject = {
  title: "StayWell",
  status: "In progress",
  category: "Family wellness & early-warning app",
  stack: ["React Native", "Expo", "TypeScript", "Supabase", "Python ML"],
  summary:
    "An Android app for families whose elderly parents live alone. A hub in the parent's home runs ML models on ambient sensor activity, with no cameras and no recordings. It learns the parent's daily routine and flags changes, falls and panic presses. The family app shows a plain-language daily status, explains why a day looks unusual and sends urgent alerts first. It also adapts to Ramadan, travel and guests staying over.",
  highlights: [
    "Routine-change detection",
    "Fall & panic alerts",
    "Push routing by urgency",
    "Supabase RLS & realtime",
    "Hub simulator for model data",
    "No cameras, no recordings",
  ],
};

export const mlProjects = [
  {
    title: "Expression Detector",
    stack: ["PyTorch", "OpenCV", "FastAPI", "Next.js"],
    summary:
      "Real-time facial expression recognition in the browser. A ResNet18 fine-tuned on FER-2013 with transfer learning classifies 7 expressions. The FastAPI backend detects every face with an OpenCV Haar cascade, crops and preprocesses each one exactly as in training, and classifies them in one batch. The Next.js frontend draws labelled boxes and probability bars on a live webcam feed or an uploaded photo.",
    highlights: [
      "ResNet18 · FER-2013",
      "~70% test accuracy on FER-2013",
      "Multi-face batch inference",
      "Live webcam & photo upload",
      "Images never stored",
    ],
    repo: "https://github.com/SameerFeroz663/expression-detector",
  },
  {
    title: "Flower Classifier",
    stack: ["TensorFlow", "Keras", "Flask", "Next.js"],
    summary:
      "Image classifier that recognises 5 flower species: daisy, dandelion, roses, sunflowers and tulips. A MobileNetV2 base with a custom classification head was trained in Google Colab using transfer learning and data augmentation. A Flask API serves the model with validated uploads and confidence thresholds, and a Next.js frontend offers drag-and-drop upload with ranked probabilities.",
    highlights: [
      "MobileNetV2 transfer learning",
      "Data augmentation",
      "Confidence thresholding",
      "Drag-and-drop UI",
    ],
    repo: "https://github.com/SameerFeroz663/Flower-Classifier",
  },
  {
    title: "Image Classification with Deep Learning",
    stack: ["Python", "PyTorch"],
    summary:
      "Built and compared an MLP baseline, a custom CNN and a pretrained ResNet18 fine-tuned through transfer learning, with custom data pipelines and training loops to measure the accuracy gained from convolutional layers and pretrained features.",
    highlights: ["MLP vs CNN vs ResNet18", "Transfer learning", "Custom training loops"],
  },
  {
    title: "Supervised Learning Model Comparison",
    stack: ["Python", "scikit-learn", "pandas", "NumPy"],
    summary:
      "Implemented and evaluated three regression and three classification algorithms end to end, covering preprocessing, training and a side-by-side performance comparison.",
    highlights: ["3 regression models", "3 classification models", "Evaluation"],
  },
];

export const clientProjects = [
  {
    title: "RiderSurance",
    category: "AI Benefits Assistant",
    tags: ["RAG", "OpenAI", "Vector Search"],
    description:
      "RAG-powered benefits assistant that answers employee questions about health insurance enrollment, deductibles and coverage from the plan documents.",
    url: "https://ridersurance.app.bp-assist.com/",
  },
  {
    title: "Redline Command",
    category: "AI Simulation Platform",
    tags: ["LLM", "TTS", "Real-time"],
    description:
      "Fire incident simulation where admins create scenarios, AI generates voice scripts and bots run them live, while the player acts as Incident Commander and is scored on each decision.",
    url: "https://redline-comand.mooo.com",
  },
  {
    title: "Chase Health",
    category: "Health Tech Platform",
    tags: ["Telehealth", "DeepL i18n", "SaaS"],
    description:
      "Virtual women's health platform for metabolic health and menopause care, with multilingual support powered by OpenAI and DeepL.",
    url: "https://chasehealthco.ca/",
  },
  {
    title: "Fairway Realty Group",
    category: "Real Estate Platform",
    tags: ["MLS API", "Twilio", "BoldSign"],
    description:
      "Flat-fee brokerage with live MLS and Realtor.com syndication, Twilio SMS automation and BoldSign e-signatures for end-to-end contract workflows.",
    url: "https://fairwayrealtygroup.org",
  },
  {
    title: "10 Homeowners",
    category: "Lead Generation",
    tags: ["Next.js", "HubSpot CRM"],
    description:
      "Landing page with an interactive quiz that captures homeowner data and syncs each lead into HubSpot for automated follow-up.",
    url: "https://10homeowners.vercel.app/",
  },
  {
    title: "Vamos Spanish",
    category: "EdTech Platform",
    tags: ["Web App", "Language Learning"],
    description:
      "Spanish learning platform with structured, immersive lessons for students at every level.",
    url: "https://go.vamospanish.com",
  },
];
