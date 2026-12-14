export const personalInfo = {
  name: "Yerubanti Sai Prasad",
  shortName: "Sai Prasad",
  role: "Full Stack Engineer",
  taglines: [
    "Full Stack Engineer",
    "Distributed Systems",
    "Agentic AI & LLMs",
    "React.js & Node.js",
    "Real-Time Applications",
  ],
  email: "ysaiprasad345@gmail.com",
  phone: "+91 9398466274",
  location: "Mumbai, India",
  github: "https://github.com/Saiprasad01",
  linkedin: "",
  bio: "Full Stack Engineer with 3+ years of experience at Jio Platforms, building scalable web applications and high-throughput microservices for products serving 4M+ daily active users.",
  bio2: "I work across React, Next.js, Angular, Node.js, and Python, with a focus on distributed systems, real-time products, and agentic AI. My work has improved API response times by 50%, supported 500K+ RabbitMQ messages per minute, and brought AI-powered conversational experiences to 4+ Jio services.",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "4M+", label: "Daily Active Users" },
    { value: "500K+", label: "Messages / Minute" },
    { value: "50%", label: "Faster API Responses" },
  ],
};

export const skills = {
  categories: [
    {
      name: "Frontend Development",
      skills: [
        "React.js", "Next.js", "Angular", "TypeScript", "JavaScript (ES6+)",
        "HTML5", "CSS3", "Redux", "Context API", "Norigin Spatial Navigation",
        "Responsive Design",
      ],
    },
    {
      name: "Generative AI & LLMs",
      skills: [
        "Agentic AI", "RAG", "LLM Integration", "Prompt Engineering",
        "LangChain", "LangGraph", "MCP", "AI Agents", "Vector Databases",
        "Embeddings", "Conversational AI", "Function Calling", "STT/TTS",
      ],
    },
    {
      name: "Backend & APIs",
      skills: [
        "Node.js", "Express.js", "Python", "FastAPI", "RESTful API Design",
        "JWT Authentication", "MongoDB", "PostgreSQL", "GraphQL (basics)",
      ],
    },
    {
      name: "Distributed Systems",
      skills: [
        "Distributed Systems", "Event-Driven Architecture", "WebSockets",
        "RabbitMQ", "Redis", "Docker", "Kubernetes", "GCP", "CI/CD",
      ],
    },
    {
      name: "Performance & Quality",
      skills: [
        "Core Web Vitals", "Lazy Loading", "Code Splitting",
        "Debouncing/Throttling", "Jest", "React Testing Library",
        "WCAG Accessibility", "SEO Best Practices",
      ],
    },
    {
      name: "Build & DevOps",
      skills: [
        "Webpack", "Vite", "Babel", "Git", "CI/CD Pipelines", "Postman",
        "Agile/Scrum",
      ],
    },
    {
      name: "Computer Science",
      skills: [
        "Data Structures & Algorithms", "OOP", "SQL", "DBMS",
        "Operating Systems", "C", "C++",
      ],
    },
  ],
};

export const experience = [
  {
    id: 1,
    company: "Jio Platforms Limited",
    role: "Software Engineer",
    period: "Oct 2023 – Present",
    location: "Navi Mumbai, India",
    color: "#63e8c7",
    highlights: [
      "Designed and scaled JioTV+ microservices for search, playback, recommendations, metadata, and user services, serving 4M+ daily active users with 99.9% uptime.",
      "Supported 10M+ search requests per day and 100K+ requests per second for Continue Watching workflows; cut API response times by 50% through Redis caching, database indexing, and query optimization.",
      "Built services processing 500K+ RabbitMQ messages per minute and delivered Cricket Live, Elections, and Stock Market widgets across JioTV+, STB, MyJio, and CrazyFox, driving a 30% engagement rise on STB.",
      "Developed JioBharatIQ, an agentic AI platform using LangChain, LangGraph, RAG, LLMs, tool calling, and MCP; integrated enterprise services over REST and gRPC with JWT authentication, PII masking, and observability. Deployed across 4+ Jio services.",
      "Built reusable components and AI-driven Brand Analytics for Reliance Corporate's media intelligence platform; reduced API calls by 40%+ with debouncing and throttling.",
    ],
    tech: [
      "React.js", "Next.js", "Angular", "TypeScript", "Node.js", "Express.js",
      "Python", "FastAPI", "LangChain", "LangGraph", "RabbitMQ", "Redis",
      "MongoDB", "Cassandra", "PostgreSQL", "Kubernetes", "gRPC", "MCP",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "JioTV+ Platform Services",
    description: "Scalable search, playback, recommendation, metadata, and user services for JioTV+, serving over 4M daily active users.",
    longDescription: "Designed and scaled backend microservices supporting core JioTV+ experiences. The platform serves 4M+ daily active users with 99.9% uptime and handles 10M+ search requests per day. Continue Watching workflows support 100K+ requests per second. Improved API response times by 50% through Redis caching, database indexing, and query optimization.",
    tech: ["Node.js", "Express.js", "Kubernetes", "MongoDB", "Cassandra", "Redis", "RabbitMQ"],
    image: "📺",
    color: "#63e8c7",
    impact: "4M+ daily users",
    category: "Distributed Systems",
  },
  {
    id: 2,
    title: "JioBharatIQ — Conversational AI",
    description: "Agentic AI platform enabling voice and text interactions and enterprise workflow automation across 4+ Jio services.",
    longDescription: "Developed production-ready AI microservices using LangChain, LangGraph, LLMs, RAG, prompt engineering, tool calling, and MCP integrations. Connected enterprise applications through REST APIs and gRPC, with secure JWT authentication, PII masking, and observability for production deployments.",
    tech: ["Python", "FastAPI", "LangChain", "LangGraph", "RAG", "MCP", "gRPC", "JWT"],
    image: "🤖",
    color: "#f763c7",
    impact: "4+ Jio services",
    category: "Agentic AI",
  },
  {
    id: 3,
    title: "Jio News Real-Time Widgets",
    description: "Cricket Live, Elections, and Stock Market widgets across JioTV+, STB, MyJio, and CrazyFox, driving a 30% engagement rise on STB.",
    longDescription: "Engineered real-time widgets and the supporting home service for multiple Jio products. Express.js services process 500K+ RabbitMQ messages per minute, with Redis caching contributing to a 50% reduction in API response times.",
    tech: ["Angular", "Node.js", "Express.js", "WebSockets", "RabbitMQ", "Redis"],
    image: "📊",
    color: "#4f8ef7",
    impact: "+30% STB engagement",
    category: "Real-Time",
  },
  {
    id: 4,
    title: "Reliance Media Intelligence Platform",
    description: "Enterprise media intelligence platform with reusable UI components, server-side data workflows, and AI-driven Brand Analytics.",
    longDescription: "Built reusable components with server-side pagination, sorting, and filtering for Reliance Corporate's media intelligence platform. Enhanced Brand Analytics with AI-driven insights and search suggestions, and reduced API calls by 40%+ through debouncing and throttling.",
    tech: ["Next.js", "Python", "FastAPI", "PostgreSQL", "AI Features"],
    image: "📰",
    color: "#ffd663",
    impact: "40%+ fewer API calls",
    category: "Enterprise",
  },
  {
    id: 5,
    title: "AI Agent Development",
    description: "Exploring multi-agent AI pipelines, orchestration patterns, tool-use flows, and agentic task loops with TypeScript.",
    longDescription: "An ongoing exploration of LLM-native application architecture using TypeScript and the Anthropic SDK. Building multi-agent pipelines with agent orchestration, tool-use flows, and agentic task loops.",
    tech: ["TypeScript", "Anthropic SDK", "Multi-Agent Pipelines", "Tool Use"],
    image: "🧠",
    color: "#a78bfa",
    impact: "Multi-agent workflows",
    category: "Personal Project",
  },
  {
    id: 6,
    title: "Happy Vacation — Tourism Platform",
    description: "SEO-optimized full-stack tourism platform with AI-driven travel recommendations, secure authentication, and itinerary planning.",
    longDescription: "Built a full-stack tourism platform featuring personalized AI-driven travel recommendations, secure JWT authentication, trip itinerary planning, and server-side pagination. Structured MongoDB schemas for users, destinations, trips, and reviews.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "SEO"],
    image: "✈️",
    color: "#63e8c7",
    impact: "Full-stack product",
    category: "Personal Project",
  },
];

export const education = [
  {
    institution: "Indian Institute of Information Technology (IIIT), Surat",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2019 – 2023",
    cgpa: "7.45",
    location: "Surat, Gujarat",
    highlights: [
      "Core CS: Data Structures and Algorithms, OOP, DBMS, and Operating Systems",
      "Solved 500+ DSA problems; AIR 487 in a national coding challenge",
    ],
  },
];
