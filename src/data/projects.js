export const projectCategories = [
  "All",
  "Applied AI/ML",
  "Full Stack",
  "Mobile Apps"
];

export const projectsData = [
  {
    id: "bharatanatyam-learning-app",
    title: "AI-Based Bharatanatyam Learning App",
    tagline: "Real-time Bharatanatyam mudra recognition and practice assistance",
    shortDescription: "A real-time learning application featuring Bharatanatyam gesture recognition and practice assistance, powered by YOLO/CNN, OpenCV, MediaPipe, and cross-platform Flutter integration.",
    detailedDescription: "Awarded 1st place in the Smart India Hackathon (SIH) 2025, this project bridges classical Indian cultural dance with computer vision. The system captures live video feeds, extracts 21-point hand landmarks using MediaPipe and OpenCV, and runs YOLO/CNN classifiers on a custom curated dataset to evaluate dance gesture accuracy in real time with immediate visual feedback inside a Flutter application.",
    category: "Applied AI/ML",
    status: "Completed (SIH '25 Winner)",
    featured: true,
    year: "2024 – 2025",
    accentColor: "var(--accent-coral)",
    technologies: ["YOLO", "CNN", "OpenCV", "MediaPipe", "Flutter", "Custom Dataset"],
    github: "https://github.com/janhvibankar/Bharatanatyam-Mudra-Detector",
    live: null,
    metrics: [
      { label: "Recognition", value: "Real-Time YOLO/CNN" },
      { label: "Telemetry", value: "MediaPipe 21-Pt" },
      { label: "Recognition Standing", value: "SIH '25 Winner" }
    ],
    myContribution: [
      "Developed a learning application featuring real-time Bharatanatyam mudra recognition and practice assistance.",
      "Implemented gesture recognition using YOLO/CNN, OpenCV and MediaPipe, with a custom dataset and Flutter application integration.",
      "Designed real-time feedback to assess dance gesture accuracy."
    ],
    keyFeatures: [
      "Real-time Bharatanatyam mudra recognition and practice assistance.",
      "Computer vision pipeline combining YOLO/CNN, OpenCV, and MediaPipe.",
      "Custom curated and annotated classical dance gesture dataset.",
      "Interactive Flutter mobile application providing real-time gesture accuracy feedback."
    ],
    challenges: [
      "Handling rotational wrist movement and self-occlusions during rapid dance movements.",
      "Achieving low-latency inference on mobile devices for smooth real-time evaluation."
    ],
    outcomes: [
      "Secured 1st prize at the national Smart India Hackathon (SIH) 2025 Grand Finale.",
      "Successfully created an accessible digital assistant for classical Indian dance learners."
    ],
    architecture: {
      type: "Computer Vision & Mobile Pipeline",
      flow: [
        "Live Camera Stream",
        "OpenCV Image Processing",
        "MediaPipe Landmark Extraction",
        "YOLO / CNN Classification",
        "Accuracy Assessment Engine",
        "Flutter Practice Feedback UI"
      ]
    }
  },
  {
    id: "migraine-guardian",
    title: "MigraineGuardian — AI Migraine Risk Prediction System",
    tagline: "Daily risk prediction using lifestyle indicators, weather telemetry & SHAP explainability",
    shortDescription: "An AI-based risk prediction system forecasting daily migraine risk from lifestyle indicators (sleep, stress, hydration, mood, screen time), weather features, a FastAPI ML service, Firebase Firestore, and an integrated RAG chatbot.",
    detailedDescription: "MigraineGuardian is an early warning health intelligence platform that analyzes multivariable lifestyle and environmental triggers to forecast daily migraine risk levels. It features an asynchronous FastAPI ML service, predictive models incorporating weather metrics, Firebase Firestore for check-ins, SHAP-based feature importance explanations, and an integrated RAG chatbot for document-grounded healthcare advice.",
    category: "Applied AI/ML",
    status: "Completed",
    featured: true,
    year: "2024 – 2025",
    accentColor: "var(--accent-lavender)",
    technologies: ["FastAPI", "Python", "SHAP", "Firebase Firestore", "React.js", "Node.js/Express", "Flutter"],
    github: "https://github.com/janhvibankar/MigraineGuardian",
    live: null,
    metrics: [
      { label: "Backend Service", value: "FastAPI ML" },
      { label: "Explainability", value: "SHAP Values" },
      { label: "Datastore", value: "Firebase Firestore" }
    ],
    myContribution: [
      "Developing a daily migraine risk prediction system using lifestyle indicators, including sleep, stress, hydration, mood and screen time.",
      "Built a FastAPI-based ML service and evaluated experimental prediction models incorporating weather features.",
      "Integrated Firebase Firestore for user check-ins and weather records, with React and Node.js/Express for the application backend.",
      "Implemented SHAP-based explanations and integrated a RAG chatbot for document-grounded healthcare information."
    ],
    keyFeatures: [
      "Daily risk prediction tracking sleep, stress, hydration, mood, and screen time.",
      "FastAPI microservice running predictive models trained with localized weather features.",
      "Firebase Firestore integration for user daily check-in logs and historical weather records.",
      "SHAP-powered visual explanations alongside an integrated RAG chatbot for grounded guidance."
    ],
    challenges: [
      "Balancing multidimensional lifestyle factors with fluctuating atmospheric parameters.",
      "Providing transparent, explainable predictions to give users actionable preventive insights."
    ],
    outcomes: [
      "Built a functional predictive pipeline combining lifestyle and environmental risk indicators.",
      "Delivered transparent SHAP attribution helping users identify their top personal triggers."
    ],
    architecture: {
      type: "Multimodal ML & Healthcare Service",
      flow: [
        "Lifestyle & Sleep Check-In Data",
        "Weather Telemetry Synchronization",
        "FastAPI Machine Learning Service",
        "SHAP Feature Attribution Explainer",
        "Firebase Firestore Datastore",
        "React & Flutter Healthcare Interface"
      ]
    }
  },
  {
    id: "rag-chatbot-migraine",
    title: "RAG Chatbot — MigraineGuardian Module",
    tagline: "RAG pipeline with LangChain, MongoDB Atlas vector storage & Groq / Google AI",
    shortDescription: "A specialized clinical RAG assistant utilizing LangChain for offline document loading and chunking, MongoDB Atlas for vector storage and 6-message conversational history, and Groq LLM / Google AI API integration.",
    detailedDescription: "Designed as an integrated knowledge module for MigraineGuardian, this conversational system grounds responses in verified medical literature. It leverages LangChain for offline document ingestion, semantic chunking, and embedding generation, uses MongoDB Atlas for vector storage and conversational memory (tracking the six most recent messages for context), and connects to Groq LLM and Google AI APIs via a Node.js/Express backend and React frontend.",
    category: "Applied AI/ML",
    status: "Completed",
    featured: true,
    year: "2025",
    accentColor: "var(--accent-coral)",
    technologies: ["RAG", "LangChain", "MongoDB Atlas", "Groq LLM", "Google AI API", "Node.js/Express", "React.js"],
    github: "https://github.com/janhvibankar/Migraine-RAG-Chatbot",
    live: null,
    metrics: [
      { label: "Vector Datastore", value: "MongoDB Atlas" },
      { label: "Memory Window", value: "6 Recent Msgs" },
      { label: "Inference", value: "Groq & Google AI" }
    ],
    myContribution: [
      "Developed a RAG pipeline with LangChain-based offline document loading, chunking, embeddings and vector retrieval.",
      "Integrated MongoDB Atlas for vector storage and persistent conversational history, with the six most recent messages used to provide context for response generation.",
      "Integrated Groq LLM inference and Google AI API services with a Node.js/Express backend and React frontend."
    ],
    keyFeatures: [
      "LangChain-based document ingestion, semantic chunking, and dense embedding retrieval.",
      "MongoDB Atlas vector search and conversational memory tracking the 6 most recent dialogue turns.",
      "Dual inference capability leveraging Groq LLM ultra-fast inference and Google AI API services.",
      "Responsive React interface with streaming grounded citations and conversation persistence."
    ],
    challenges: [
      "Preserving semantic boundaries across complex clinical guidelines during chunking.",
      "Maintaining stateful conversational context while keeping response latency sub-second."
    ],
    outcomes: [
      "Eliminated hallucinated healthcare advice through bounded retrieval contexts.",
      "Achieved fast, conversational medical question-answering with verifiable citations."
    ],
    architecture: {
      type: "RAG & Conversational Memory Pipeline",
      flow: [
        "Offline Clinical Literature Ingestion",
        "LangChain Chunking & Embeddings",
        "MongoDB Atlas Vector Store & Index",
        "6-Message Conversational Memory Context",
        "Groq LLM & Google AI API Inference",
        "Node.js/Express Backend & React Frontend"
      ]
    }
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System — MERN Stack",
    tagline: "Full-stack healthcare operations platform with role-based auth & optimized MongoDB queries",
    shortDescription: "A comprehensive MERN-stack full-stack application for patient registration and appointment scheduling, featuring role-based authentication, optimized MongoDB queries, and secure REST APIs.",
    detailedDescription: "Built to streamline healthcare administrative workflows, this full-stack web application orchestrates patient registration, doctor appointment bookings, and medical records. It implements robust role-based authentication, optimized MongoDB indexing for rapid data retrieval, and modular REST APIs built with Express.js and Node.js.",
    category: "Full Stack",
    status: "Completed",
    featured: true,
    year: "2024",
    accentColor: "var(--accent-lavender)",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Role-Based Auth"],
    github: "https://github.com/janhvibankar/Hospital-Management-System",
    live: null,
    metrics: [
      { label: "Stack", value: "MERN Stack" },
      { label: "Authentication", value: "Role-Based Auth" },
      { label: "Query Optimization", value: "MongoDB Indexed" }
    ],
    myContribution: [
      "Developed a full-stack application for patient registration and appointment scheduling.",
      "Implemented role-based authentication and optimized MongoDB queries to improve data retrieval performance.",
      "Designed REST APIs for secure backend communication."
    ],
    keyFeatures: [
      "Patient registration and conflict-free appointment scheduling interface.",
      "Role-based authentication protecting sensitive administrative and clinical portals.",
      "Optimized MongoDB indexing and schema design for high-throughput queries.",
      "Modular, documented RESTful APIs powering secure client-server communication."
    ],
    challenges: [
      "Optimizing query performance across large mock patient records and scheduling collections.",
      "Enforcing strict role-based route guards and token verification middleware."
    ],
    outcomes: [
      "Built a reliable, scalable healthcare administration application.",
      "Demonstrated measurable retrieval latency improvements through query optimization."
    ],
    architecture: {
      type: "MERN Stack MVC Architecture",
      flow: [
        "React.js Client Interface",
        "Express REST Routing & Role-Based Auth",
        "Controller Logic Layer",
        "Optimized MongoDB Mongoose Schemas",
        "Secure Token-Based API Session Vault"
      ]
    }
  },
  {
    id: "kplus-repair-app",
    title: "KPlus: Doorstep Mobile Repair Booking App",
    tagline: "Multi-page web app for smartphone brand browsing, repair pricing & doorstep booking",
    shortDescription: "A multi-page web app for browsing smartphone brands and models, comparing repair prices, and booking doorstep repairs, with a Node.js, Express and MongoDB authentication backend.",
    detailedDescription: "KPlus is a collaborative team project for discovering doorstep smartphone repair services. Users sign up or log in, pick a brand and model, choose a service city, add repair services to a live cost estimate in INR, and confirm a booking. It brings brand selection, model-level repair catalogs, price comparison and service-city selection into one guided flow for regional Maharashtra service areas (Islampur, Sangli, Kolhapur, Karad).",
    category: "Full Stack",
    status: "Completed",
    featured: false,
    year: "2025",
    accentColor: "var(--accent-coral)",
    technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "bcryptjs"],
    github: "https://github.com/janhvibankar/KPlus-Mobile_Phone_Repair_Booking_Platform",
    live: null,
    metrics: [
      { label: "Supported Brands", value: "11 Brands" },
      { label: "Device Pages", value: "69 Models" },
      { label: "Backend API", value: "Express & Mongoose" }
    ],
    myContribution: [
      "Collaborative team project; see my contribution above.",
      "Developed the backend authentication REST APIs (/api/register, /api/login) with duplicate-email checks and bcryptjs password hashing.",
      "Built the client-side authentication flow, brand hub navigation, interactive repair cart with INR currency formatting, and client-side .txt account summary generation."
    ],
    keyFeatures: [
      "User registration and login via REST API with duplicate-email check and bcryptjs password hashing (10 salt rounds).",
      "Authentication gate on the landing page with user-initials avatar and logout confirmation.",
      "Brand hub and brand model pages covering 11 brands and 69 device repair pages.",
      "Interactive repair cart: add/remove services, dynamic total with en-IN currency formatting, city selector, and booking confirmation modal.",
      "Downloadable .txt account summary generated client-side after login or signup.",
      "Hero slider and FAQ accordions on the landing page."
    ],
    challenges: [
      "Orchestrating multi-page redirect navigation between brand catalogs, model lists, and device repair detail pages.",
      "Managing dynamic cart state and Indian-locale currency calculations cleanly across vanilla JavaScript modules."
    ],
    outcomes: [
      "Delivered a fully integrated multi-page repair booking web application with a robust Express/MongoDB backend.",
      "Streamlined regional doorstep repair discovery across 4 Maharashtra service cities."
    ],
    architecture: {
      type: "Service Booking & Catalog Pipeline",
      flow: [
        "Auth Modal -> Brand & Model Catalog -> Repair Cart & Booking",
        "Landing page + auth modal (client/index.html, script.js)",
        "POST /api/register or /api/login to Express API (server.js)",
        "Mongoose User model in MongoDB (users collection)",
        "API returns sanitized JSON; client stores currentUser",
        "Brand hub & repair cart; Repair cart and booking confirmation"
      ]
    }
  },
  {
    id: "placeholder-ios-app",
    title: "iOS Application Development",
    tagline: "Functional mobile experience concept",
    shortDescription: "An iOS application development project focused on creating a functional mobile experience with an intuitive interface and practical features.",
    detailedDescription: "Currently a placeholder project for an iOS application.",
    category: "Mobile Apps",
    status: "Placeholder",
    featured: false,
    placeholder: true,
    year: "2026",
    technologies: ["Swift", "SwiftUI"],
    github: null,
    live: null,
    metrics: []
  },
  {
    id: "placeholder-ats-checker",
    title: "Resume ATS Score Checker",
    tagline: "Resume analysis application concept",
    shortDescription: "A resume analysis application concept that evaluates resumes against job descriptions and provides feedback on ATS compatibility and relevant keywords.",
    detailedDescription: "Currently a placeholder project for a resume analysis tool.",
    category: "Full Stack",
    status: "Placeholder",
    featured: false,
    placeholder: true,
    year: "2026",
    technologies: ["Placeholder"],
    github: null,
    live: null,
    metrics: []
  },
  {
    id: "blockchain-certificate-verification",
    title: "Blockchain Certificate Verification System",
    tagline: "Tamper-proof credential verification using Ethereum, IPFS & React",
    shortDescription: "A decentralized certificate verification platform enabling institutions to issue tamper-proof credentials on Ethereum (Sepolia testnet), with IPFS for document storage, MetaMask wallet integration, and a React frontend for instant verification by employers and verifiers.",
    detailedDescription: "This project builds a trustless credential verification system where educational institutions and organizations issue digital certificates as NFTs (ERC-721) on the Ethereum Sepolia testnet. Certificate metadata and documents are stored on IPFS via Pinata, ensuring immutability and censorship resistance. The React frontend integrates MetaMask for wallet connections, allowing issuers to mint certificates and verifiers to instantly validate authenticity by checking on-chain ownership and IPFS content hashes. The smart contract enforces role-based access control (only authorized issuers can mint), and the system emits events for off-chain indexing. This eliminates forged credentials and provides a transparent, auditable verification trail without centralized authorities.",
    category: "Full Stack",
    status: "Completed",
    featured: true,
    year: "2025",
    accentColor: "var(--accent-lime)",
    technologies: ["Solidity", "Ethereum (Sepolia)", "Hardhat", "IPFS (Pinata)", "React.js", "MetaMask", "Ethers.js", "Node.js/Express"],
    github: "https://github.com/janhvibankar/Blockchain-Certificate-Verification-System",
    live: null,
    metrics: [
      { label: "Network", value: "Ethereum Sepolia" },
      { label: "Verification Time", value: "~15 sec on-chain" },
      { label: "Smart Contract", value: "ERC-721 + Role Control" }
    ],
    myContribution: [
      "Designed and deployed an ERC-721 smart contract with role-based access control (OpenZeppelin AccessControl) for authorized certificate issuance on Ethereum Sepolia.",
      "Built the complete React frontend with MetaMask integration (Ethers.js v6) for wallet connection, certificate minting, and instant verification flows.",
      "Integrated IPFS via Pinata for decentralized certificate document and metadata storage, ensuring content-addressed immutability.",
      "Implemented issuer dashboard for batch certificate minting and verifier interface for one-click on-chain validation with IPFS hash cross-check."
    ],
    keyFeatures: [
      "ERC-721 NFT certificates with on-chain provenance and immutable ownership records.",
      "Role-based issuer authorization using OpenZeppelin AccessControl (only whitelisted addresses can mint).",
      "IPFS (Pinata) integration for decentralized, tamper-proof certificate document and metadata storage.",
      "MetaMask wallet connection via Ethers.js v6 for seamless Web3 user experience.",
      "Instant verification portal: verifiers scan QR code or enter certificate ID to validate on-chain ownership and IPFS content hash.",
      "Event-driven architecture emitting Transfer and Issued events for off-chain indexing and analytics."
    ],
    challenges: [
      "Ensuring gas-efficient batch minting for institutional issuers issuing hundreds of certificates per transaction.",
      "Handling IPFS gateway latency and Pinata rate limits while maintaining responsive verification UX.",
      "Designing a secure role management flow for adding/removing authorized issuers without contract upgradeability."
    ],
    outcomes: [
      "Deployed and verified smart contract on Sepolia testnet with 100+ test certificates minted and verified.",
      "Achieved sub-20-second end-to-end verification latency from wallet connect to on-chain validation result.",
      "Delivered a production-ready dApp architecture extensible to mainnet with minimal configuration changes."
    ],
    architecture: {
      type: "Decentralized Verification & Web3 Pipeline",
      flow: [
        "Issuer Connects MetaMask (Ethers.js v6)",
        "Certificate Metadata & Document Uploaded to IPFS (Pinata)",
        "Smart Contract Mint: ERC-721 safeMint with Role Check",
        "On-Chain Event Emission (Transfer + Custom Issued Event)",
        "Verifier Enters Certificate ID or Scans QR Code",
        "Frontend Reads On-Chain Owner & Token URI → IPFS Hash Cross-Check"
      ]
    }
  }
];
