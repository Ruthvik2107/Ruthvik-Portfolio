export const personalInfo = {
  name: "Ruthvik Katcha",
  headline:
    "Computer Science & Data Science Student | AI Engineer | Data Analyst | ML Enthusiast",
  tagline:
    "Building intelligent systems, extracting insights from data, and creating AI-powered solutions that solve real-world problems.",
  location: "India",
  email: "ruthvik0721@gmail.com",
  phone: "9866513274",
  linkedin: "https://www.linkedin.com/in/ruthvik-katcha-893522375/",
  github: "https://github.com/Ruthvik2107",
  resumeUrl: "/resume.pdf",
};

export const heroContent = {
  greeting: "Hi, I'm Ruthvik Katcha",
  title: "Computer Science & Data Science Student",
  roles: ["AI Engineer", "Data Analyst", "Machine Learning Enthusiast"],
  description:
    "Transforming Data into Intelligent Solutions through Artificial Intelligence, Machine Learning, Analytics, and Generative AI.",
  typingTexts: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Analytics",
    "Generative AI",
    "Deep Learning",
    "NLP & RAG Systems",
  ],
};

export const aboutContent = {
  paragraphs: [
    "I am a passionate Computer Science and Data Science undergraduate pursuing B.Tech at ANITS with a strong interest in Artificial Intelligence, Machine Learning, Data Analytics, Generative AI, and Business Intelligence.",
    "I enjoy solving real-world challenges using data-driven methodologies and building intelligent systems that create meaningful impact.",
    "My journey combines strong analytical thinking, software development, machine learning expertise, and modern AI technologies.",
  ],
};

export const education = {
  degree: "B.Tech",
  field: "Computer Science and Data Science",
  institution: "Anil Neerukonda Institute of Technology and Sciences (ANITS)",
  period: "2023 – 2027",
  cgpa: "8.52",
};

export const skillCategories = [
  {
    title: "Programming",
    icon: "code",
    skills: ["Python", "SQL", "R", "C", "Java"],
  },
  {
    title: "Data Analytics",
    icon: "chart",
    skills: ["Pandas", "NumPy", "Power BI", "Data Visualization"],
  },
  {
    title: "Machine Learning",
    icon: "brain",
    skills: [
      "Machine Learning",
      "NLP",
      "Predictive Analytics",
      "Deep Learning Fundamentals",
    ],
  },
  {
    title: "Generative AI",
    icon: "sparkles",
    skills: ["LLMs", "Prompt Engineering", "RAG Systems", "AI Workflows"],
  },
  {
    title: "Tools",
    icon: "tools",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Power BI"],
  },
  {
    title: "Soft Skills",
    icon: "users",
    skills: ["Communication", "Teamwork", "Problem Solving", "Adaptability"],
  },
];

export const experience = {
  title: "Data Analytics Intern",
  company: "IDEAS Foundation",
  responsibilities: [
    "Built Power BI dashboards and KPI reports",
    "Performed data analysis using Pandas and NumPy",
    "Applied NLP techniques for sentiment analysis",
    "Learned Generative AI and LLM concepts",
    "Worked on research methodology",
    "Explored business intelligence solutions",
  ],
};

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  featured?: boolean;
  badge?: string;
  gradient: string;
  icon: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "scholar-bot",
    title: "Scholar Bot",
    description:
      "AI-powered Resume Analyzer that leverages NLP and Generative AI to identify skill gaps and provide personalized career recommendations.",
    techStack: ["Python", "NLP", "Generative AI"],
    features: [
      "Resume Analysis",
      "Skill Gap Detection",
      "Career Recommendations",
      "AI Insights",
    ],
    gradient: "from-blue-600/20 to-cyan-500/20",
    icon: "bot",
  },
  {
    id: "judicial-rag-bot",
    title: "Judicial RAG Bot",
    description:
      "An advanced Legal AI Assistant built using Retrieval-Augmented Generation (RAG) that helps users retrieve, analyze, and understand judicial documents, legal precedents, and case-related information through natural language queries.",
    techStack: [
      "Python",
      "LangChain",
      "Vector Database",
      "RAG",
      "LLMs",
      "NLP",
    ],
    features: [
      "Legal Document Retrieval",
      "Context-Aware Responses",
      "Semantic Search",
      "Case Law Analysis",
      "AI-powered Legal Assistance",
      "Knowledge Base Querying",
    ],
    featured: true,
    badge: "Featured AI Project",
    gradient: "from-violet-600/30 to-purple-500/30",
    icon: "scale",
  },
  {
    id: "tourist-safety",
    title: "Smart Tourist Safety Application",
    description:
      "A web-based safety platform that identifies nearby hospitals and police stations using real-time geolocation.",
    techStack: ["HTML", "CSS", "JavaScript", "Maps API"],
    features: [
      "Real-time Location Tracking",
      "Emergency Services Discovery",
      "Tourist Safety Assistance",
    ],
    gradient: "from-emerald-600/20 to-teal-500/20",
    icon: "map",
  },
  {
    id: "ai-visibility",
    title: "AI Visibility Prototype",
    description:
      "AI-powered performance monitoring solution that utilizes machine learning techniques to improve decision-making and visibility.",
    techStack: ["Python", "Machine Learning"],
    features: [
      "Performance Analysis",
      "Intelligent Insights",
      "Decision Support",
    ],
    gradient: "from-amber-600/20 to-orange-500/20",
    icon: "eye",
  },
  {
    id: "house-price",
    title: "House Price Prediction",
    description:
      "Machine learning regression model for predicting housing prices using historical housing data.",
    techStack: ["Python", "Pandas", "Scikit-Learn"],
    features: [
      "Data Cleaning",
      "Feature Engineering",
      "Regression Modeling",
      "Prediction System",
    ],
    gradient: "from-rose-600/20 to-pink-500/20",
    icon: "home",
  },
  {
    id: "iris-classification",
    title: "Iris Flower Classification",
    description:
      "Machine learning classification system that predicts flower species using supervised learning algorithms.",
    techStack: ["Python", "Machine Learning"],
    features: [
      "Classification Model",
      "Data Processing",
      "Model Evaluation",
    ],
    gradient: "from-indigo-600/20 to-blue-500/20",
    icon: "flower",
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    icon: "oracle",
  },
  {
    title: "Power BI Certification",
    issuer: "Microsoft",
    icon: "powerbi",
  },
  {
    title: "Data Analytics Certification",
    issuer: "Professional",
    icon: "analytics",
  },
  {
    title: "Tata Data Visualisation Job Simulation",
    issuer: "Tata",
    icon: "tata",
  },
  {
    title: "Python Data Structures Certification",
    issuer: "Professional",
    icon: "python",
  },
];

export const achievements = [
  { label: "Projects Built", value: 6, suffix: "+" },
  { label: "AI & ML Solutions", value: 0, text: "Developed" },
  { label: "Data Analytics", value: 0, text: "Experience" },
  { label: "Generative AI", value: 0, text: "Certified" },
  { label: "B.Tech Student", value: 2023, suffix: "-2027" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
