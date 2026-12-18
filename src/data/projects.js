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
    id: "library-management-system",
    title: "Library Management System",
    tagline: "Java Swing desktop application for catalog management, secure circulation, and fine calculation",
    shortDescription: "A robust Java Swing desktop application backed by MySQL 8.0 for managing library catalogs, members, and book circulation, featuring PBKDF2-secured login and transactional integrity.",
    detailedDescription: "Audited, secured, tested, and documented a group-built academic project. This application provides a full management suite for library operations, including book issuing, returns, and inventory tracking. It implements a three-layer architecture (GUI -> DAO/Logic -> Models) ensuring transactional consistency for all circulation activity, with PBKDF2-HMAC-SHA256 password security and protection against SQL injection.",
    category: "Full Stack",
    status: "Completed",
    featured: false,
    year: "2025",
    accentColor: "var(--accent-lime)",
    technologies: ["Java SE 23", "Swing", "JDBC", "MySQL 8.0", "PBKDF2"],
    github: "https://github.com/janhvibankar/LibraryManagementSystem",
    live: null,
    metrics: [
      { label: "Unit Tests", value: "28/28 Pass" },
      { label: "Integration Tests", value: "29/29 Pass" },
      { label: "Architecture", value: "3-Tier Swing" }
    ],
    myContribution: [
      "Refactored the application to remove hardcoded credentials and configuration, moving settings to OS environment variables.",
      "Fixed inventory corruption bugs where stock could become negative or exceed library capacity.",
      "Implemented PBKDF2-HMAC-SHA256 password security with automatic legacy migration.",
      "Reconstructed missing schema/sample data and wrote full project documentation including ER diagrams."
    ],
    keyFeatures: [
      "Transactional book issue/return flows enforcing inventory integrity.",
      "Live dashboard showing total books, members, active loans, and today's activity.",
      "Fine calculation preview at $5.00/day for overdue returns.",
      "Secure member management with active-loan deletion blocks."
    ],
    challenges: [
      "Ensuring SQL-level constraints (FKs, CHECK) correctly prevented state corruption during high-concurrency circulation tasks.",
      "Managing Swing's Event Dispatch Thread for complex multi-form interaction."
    ],
    outcomes: [
      "Achieved 100% pass rate across 57 unit/integration tests on JDK 23.",
      "Established a documented, secure, and maintainable codebase."
    ],
    architecture: {
      type: "3-Layer Desktop Architecture",
      flow: [
        "Swing GUI (com.library.gui)",
        "DAO/Business Logic (com.library.dao)",
        "Models & JDBC Layer",
        "MySQL 8.0 Database (InnoDB)"
      ]
    },
    notes: [
      "TODO: Add contributor permissions and LICENSE to repository.",
      "Known limitations: Lacks table filtering, CSV exports, and connection pooling (HikariCP).",
      "Media: Recommended screenshots (1200x800px): Login, Dashboard, Issue Book, Return Book with Fine Preview, ER Diagram."
    ]
  },
  {
    id: "kagwad-taluka-app",
    title: "Kagwad Taluka App",
    tagline: "Private community app for residents of Kagwad Taluka",
    shortDescription: "A private community app for residents of Kagwad Taluka, covering community news, announcements, village/vehicle/school directories, local advertisements, and welfare scheme information, in English and Kannada. 500+ downloads on Google Play (as of December 2026).",
    detailedDescription: "Kagwad Taluka App is a private community app for residents of Kagwad Taluka, covering community news, announcements, village/vehicle/school directories, local advertisements, and welfare scheme information, in English and Kannada. 500+ downloads on Google Play (as of December 2026).",
    category: "Mobile Apps",
    status: "Completed",
    featured: false,
    year: "2026",
    accentColor: "var(--accent-lavender)",
    technologies: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
    github: null,
    live: "https://play.google.com/store/apps/details?id=com.oysterkode.kagwad",
    keyFeatures: [
      "Community news and announcements in English and Kannada.",
      "Village, vehicle, and school directories.",
      "Local advertisements and welfare scheme information.",
      "On-the-fly bilingual language translation support.",
      "Push notifications via Firebase Cloud Functions.",
      "Guest-first sign-in and transactional engagement features like likes and deep linking."
    ],
    challenges: [],
    freelance: true,
    notes: [
      "TODO: Add project screenshots (1200x800px): Home Feed, Directory, News Detail."
    ]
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
    tagline: "Tamper-evident certificate verification on an Ethereum smart contract",
    shortDescription: "A decentralized app that records academic certificates on an Ethereum smart contract, so anyone can verify authenticity and detect file tampering in seconds.",
    detailedDescription: "A decentralized application for issuing, verifying and revoking academic certificate records. An authorized administrator stores certificate details and a SHA-256 fingerprint of the certificate file in a Solidity smart contract. Anyone can then verify a certificate by its ID and check an uploaded file against the stored fingerprint, without a central backend server. Paper and PDF certificates are easy to forge and slow to verify; this project provides tamper-evident records and instant public verification.",
    category: "Full Stack",
    status: "Completed",
    featured: false,
    year: "2026",
    accentColor: "var(--accent-lime)",
    technologies: ["Solidity", "Hardhat", "ethers.js", "MetaMask", "Web Crypto API", "Ethereum", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/janhvibankar/Blockchain_certificate_verification",
    live: null,
    metrics: [
      { label: "Unit Tests", value: "31 Passing" },
      { label: "Smart Contract", value: "Solidity 0.8.19" },
      { label: "File Integrity", value: "SHA-256 Hashing" }
    ],
    keyFeatures: [
      "Solidity smart contract with owner-only issuance and revocation, duplicate-ID prevention, and issued/revoked events.",
      "Public verification by Certificate ID, returning Active, Revoked or Not Found, with full certificate details.",
      "Client-side SHA-256 file integrity check using the Web Crypto API; a modified file is flagged as a mismatch.",
      "Permanent revocation: a revoked certificate shows a clear revoked warning and cannot be reactivated.",
      "MetaMask wallet connection with wrong-network detection and clear error messages.",
      "Admin dashboard listing all issued certificates with counts.",
      "Read-only verification that works without a connected wallet.",
      "Automated Hardhat/Mocha/Chai test suite with 31 passing tests."
    ],
    challenges: [
      "Ensuring gas-efficient contract design for on-chain storage of certificate metadata and file fingerprints.",
      "Handling MetaMask network switching and providing clear UX for wrong-network detection.",
      "Building client-side SHA-256 hashing in-browser without backend dependency for file integrity verification."
    ],
    outcomes: [
      "31 automated smart-contract unit tests passing",
      "Public verification works without a wallet"
    ],
    architecture: {
      type: "Blockchain Verification Pipeline",
      flow: [
        "Admin connects MetaMask on the web interface",
        "Certificate file is hashed locally with SHA-256 (Web Crypto API)",
        "Signed issueCertificate transaction is sent through ethers.js",
        "Smart contract checks owner, non-empty fields and duplicate ID, then stores the record and emits an event",
        "Verifier looks up a Certificate ID through read-only contract calls (no wallet needed)",
        "Verifier uploads the file; the browser hashes it and compares it with the on-chain hash"
      ]
    }
  },
  {
    id: "j-smartread-pdf-summarizer",
    title: "J-SmartRead: AI-Powered PDF Summarizer",
    tagline: "Upload a PDF, get structured AI summaries, and ask questions with page citations",
    shortDescription: "A full-stack web app that extracts text from PDFs, generates short, medium or detailed AI summaries with Google Gemini, and answers questions about a document with page citations.",
    detailedDescription: "J-SmartRead is a full-stack MERN application for understanding long PDF documents. Signed-in users upload a PDF, browse the extracted text page by page, generate structured summaries at three depth levels, export them as Markdown, and ask questions about the document. Answers are generated from the most relevant excerpts and include page citations, and the assistant says so when the document does not contain enough information. Technical manuals, papers and reports are long and slow to read linearly, and generic chat tools rarely cite the source pages or keep a personal document library; this project addresses that.",
    category: "Full Stack",
    status: "Completed",
    featured: false,
    year: "2026",
    accentColor: "var(--accent-coral)",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Google Gemini API", "Tailwind CSS", "Vite", "Mongoose", "JWT"],
    github: "https://github.com/janhvibankar/J-SmartRead-pdf_summerizer",
    live: null,
    metrics: [
      { label: "Backend Tests", value: "87 Passing" },
      { label: "Summary Modes", value: "3 Depth Levels" },
      { label: "Upload Limit", value: "15 MB / 100 Pages" }
    ],
    keyFeatures: [
      "User registration, sign-in and profile management with hashed passwords and session cookies, with sessions revoked on sign-out and password change.",
      "PDF upload with validation of file type, size (15 MB), PDF signature and page count (100 pages), with page-by-page text extraction.",
      "Detection of scanned, image-only PDFs, with a clear message instead of a failed summary.",
      "Short, medium and detailed AI summaries with an executive brief, key takeaways and section breakdowns, using Google Gemini; long documents are summarized in stages.",
      "Document Q&A that retrieves the most relevant excerpts and returns answers with page citations; it says so when the document lacks the information.",
      "Document library with search, sorting, grid/list views, and deletion that also removes the related summaries, chats and file.",
      "Summary export as Markdown and copy to clipboard.",
      "Security controls including CSRF protection, rate limiting, upload concurrency limits and private file storage."
    ],
    challenges: [
      "Implementing staged summarization for long documents exceeding token limits without losing context across stages.",
      "Retrieving relevant document excerpts for Q&A with accurate page citations while maintaining low latency.",
      "Handling scanned/image-only PDFs gracefully with clear user feedback instead of failed processing."
    ],
    architecture: {
      type: "Document Intelligence Pipeline",
      flow: [
        "User uploads a PDF through the React interface",
        "Express API validates the file and extracts text page by page",
        "Document and extracted text are stored in MongoDB; the file is saved to private storage",
        "Gemini generates a structured short, medium or detailed summary, saved per document",
        "For questions, the API retrieves the most relevant excerpts and sends them with recent chat history to Gemini",
        "The answer returns with page citations, and the conversation is saved"
      ]
    }
  }
];
