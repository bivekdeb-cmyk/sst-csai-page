// Copied from the live CS & AI page (scaler.com/school-of-technology/cs-ai).
const img = (name) => `/images/csai-${name}-320.webp`;

export const YEARS = [
  {
    id: "year-1",
    title: "Year 1 : Foundation",
    intro:
      "Kickstart your journey by mastering the fundamentals of coding, data, and real-world problem-solving.",
    projects: [
      { title: "Build an interactive game using AI", text: "Create a fun game like Tic-Tac-Toe.", image: img("y1-game") },
      { title: "Create your own image editor", text: "Design and build a tool like mini Canva.", image: img("y1-image-editor") },
      { title: "Develop your portfolio website", text: "Keep updating with real projects.", image: img("y1-portfolio") },
      { title: "IPL performance prediction", text: "Use statistical methods to predict player performance", image: img("y1-ipl") },
      { title: "Design a database schema", text: "For apps like Instagram, Amazon, or MakeMyTrip.", image: img("y1-database") },
    ],
    skills: [
      "Python",
      "Programming Fundamentals (Java)",
      "Data Structures & Algorithms (DSA)",
      "Coding languages (HTML/CSS/JS)",
      "React",
      "Statistical Analysis & Probability Modeling",
      "Artificial Intelligence and Machine Learning",
      "Database Design",
    ],
    terms: [
      ["Term 1", ["Introduction to Computer Programming", "Web Dev 101", "Math for Programming"]],
      ["Term 2", ["DSA 101", "Web Dev II", "Maths for Data Science (Linear Algebra)"]],
      [
        "Term 3",
        [
          "Fundamental Data Structures & Applications",
          "Building Web Applications using REACT",
          "Probability & Statistics for Data Science",
        ],
      ],
      ["Term 4", ["Introduction to Database Management Systems", "Operating Systems & Concurrency", "Data Analytics 101"]],
    ],
    outcome: "By Year 1, you think like a builder who turns ideas into working software.",
  },
  {
    id: "year-2",
    title: "Year 2 : Development",
    intro: "Level up your CS and AI game—build, break, and solve real-world challenges.",
    projects: [
      { title: "Create routing system", text: "Create a city navigation optimization system for Swiggy/Zomato.", image: img("y2-routing") },
      { title: "File compression system", text: "Implement your own file compressor like WinZip.", image: img("y2-compression") },
      { title: "Autocomplete system", text: "Build an NLP-based autocomplete feature", image: img("y2-autocomplete") },
      { title: "Data analysis case studies", text: "Analyze real-world datasets (e.g., Netflix, Fitbit)", image: img("y2-data-analysis") },
      { title: "AI-powered cloud security analysis", text: "Analyse security with AI", image: img("y2-cloud-security") },
      { title: "Build an e-commerce app", text: "Develop a platform for buying and selling products", image: img("y2-ecommerce") },
    ],
    skills: [
      "Backend (MERN, SpringBoot)",
      "Machine Learning",
      "Low level design (LLD)",
      "High level design (HLD)",
      "Neural Networks",
      "Computer Vision",
    ],
    terms: [
      ["Term 5", ["Building Web Application using MERN", "Classical Machine Learning", "Computer Networks"]],
      [
        "Term 6",
        [
          "Advanced Data Structures & Algorithmic Paradigms",
          "Advanced Machine Learning",
          "Intro to Backend Engineering (springBoot)",
        ],
      ],
      [
        "Term 7",
        ["Advanced Data Structures & Algorithmic Paradigms-II", "Functional Programming using JS", "Low Level Design 101"],
      ],
      [
        "Term 8",
        [
          "Capstone Project / Open Source Contributions",
          "High Level Design 101",
          "Neural Network & Intro to Computer Vision (ML III)",
        ],
      ],
    ],
    outcome: "By Year 2, you think like an SDE-1 who understands systems, data structures, and ML.",
  },
  {
    id: "year-3",
    title: "Year 3 : Specialization",
    intro: "After mastering the basics, it’s time to choose your path and specialize.",
    tracksIntro: "In your third year of learning, choose a path that works for you:",
    tracks: [
      {
        label: "Track A",
        short: "AI/ML",
        title: "AI & Machine Learning",
        intro: "Unlock the power of GenAI and Machine Learning",
        projects: [
          { title: "Alexa-style music recognition", image: img("y3a-music") },
          { title: "Self-driving car object detection", image: img("y3a-self-driving") },
          { title: "TB detection from X-rays", image: img("y3a-tb-xray") },
          { title: "Google Street View blurring", image: img("y3a-street-view") },
          { title: "LinkedIn newsfeed personalization", image: img("y3a-newsfeed") },
        ],
        tools: ["Python", "PyTorch", "TensorFlow", "LangChain", "AWS"],
        skills: [
          "Supervised/unsupervised learning",
          "Natural language processing (NLP)",
          "Computer vision",
          "Transformers",
          "GenAI",
          "MLOps",
        ],
        terms: [
          ["Term 9", ["Computer Vision"]],
          ["Term 10", ["Natural Language Processing & Transformers"]],
          ["Term 11", ["Applied AI and ML"]],
          ["Term 12", ["ML System Design and LLMOps"]],
        ],
      },
      {
        label: "Track B",
        short: "SWE",
        title: "Software Engineering + AI",
        intro: "Build large-scale, production-grade systems for the AI era",
        projects: [
          { title: "Uber-style ride dispatch & dynamic pricing", image: img("y3b-ride-dispatch") },
          { title: "LinkedIn-scale feed & notifications", image: img("y3a-newsfeed") },
          { title: "AI-powered customer support routing", image: img("y3b-support-routing") },
          { title: "RAG-based internal search system", image: img("y2-autocomplete") },
          { title: "Distributed e-commerce backend", image: img("y3b-ecommerce-backend") },
        ],
        tools: ["TypeScript", "Python", "Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS/GCP"],
        skills: ["Distributed systems", "Microservices", "Event-driven architecture", "LLM integration", "DevOps"],
        terms: [
          ["Term 9", ["DevOps & Cloud"]],
          ["Term 10", ["Data Engineering"]],
          ["Term 11", ["Advanced High Level Design"]],
          ["Term 12", ["Application Security"]],
        ],
      },
      {
        label: "Track C",
        short: "HFT",
        title: "Algorithmic Trading (HFT)",
        note: "SST is the only undergraduate programme in India offering an Algorithmic Trading specialization",
        intro: "Build ultra-low-latency trading systems for real-world markets",
        projects: [
          { title: "High-frequency market-making engine", image: img("y3c-market-making") },
          { title: "Low-latency order matching", image: img("y3c-order-matching") },
          { title: "Statistical arbitrage system", image: img("y3c-stat-arb") },
          { title: "Real-time risk management & kill switch", image: img("y3c-risk") },
          { title: "Backtesting engine for quant strategies", image: img("y3c-backtesting") },
        ],
        tools: ["C++", "Python", "Linux", "NumPy", "Pandas", "FIX Protocol"],
        skills: [
          "High-performance C++, lock-free concurrency",
          "Quantitative modeling",
          "Latency optimization",
        ],
        terms: [
          ["Term 9", ["High-Performance C++", "Financial Market and Instruments"]],
          ["Term 10", ["System Programming and Performance Engineering"]],
          ["Term 11", ["Advance DSA for HFT"]],
          ["Term 12", ["Quant Modelling"]],
        ],
      },
    ],
  },
  {
    id: "year-4",
    title: "Year 4 : Industry Immersion",
    intro: "Time to hit the real world—dive into industry, innovate, and disrupt",
    projectsTitle: "4 Immersion Pathways",
    projects: [
      { title: "Internships", text: "Long-term (up to 1 year) at top companies", image: img("y4-internships") },
      { title: "Industry projects", text: "Sponsored by companies like Google, Amazon, Microsoft etc", image: img("y4-industry-projects") },
      { title: "Innovation Lab", text: "Robotics, AI, AR/VR, IoT research", image: img("y4-innovation-lab") },
      { title: "Startup incubation", text: "Build your own startup with SST mentorship", image: img("y4-startup") },
    ],
    terms: [
      ["Term 13", ["AI Engineering", "Industry Immersion"]],
      ["Term 14", ["Blockchain", "Industry Immersion"]],
      ["Term 15", ["Frontend Architecture"]],
      ["Term 16", ["Elective", "Industry Immersion"]],
    ],
    outcome: "By Year 4, you graduate as an SDE-2 with real production experience.",
  },
];
