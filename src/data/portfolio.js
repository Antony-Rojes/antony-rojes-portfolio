export const PROFILE = {
  name: 'ANTONY ROJES CORERA M',
  shortName: 'ANTONY ROJES M',
  role: 'Full-Stack & AI/ML Engineer',
  subheadline:
    'Computer Science Engineer driven by innovation, analytical thinking, and technological advancement. Passionate about solving complex problems, exploring emerging technologies, and developing practical solutions with a strong emphasis on engineering excellence, adaptability, and continuous learning.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'antonyrojesm@gmail.com',
  resumeUrl: 'https://drive.google.com/drive/folders/1AQOByrOkrZW5smu4wdcooewH32JP-nQv?usp=sharing',
  links: {
    linkedin: 'https://www.linkedin.com/in/antont-rojes/',
    github: 'https://github.com/Antony-Rojes',
    leetcode: 'https://leetcode.com/u/Antony_Rojes_Corera_M/',
    codechef: 'https://www.codechef.com/users/kpr24cs017',
  },
};

export const EDUCATION = {
  degree: 'B.E., Computer Science and Engineering',
  institution: 'KPR Institute of Engineering and Technology, Coimbatore',
  period: 'Sep 2024 – 2028',
  cgpa: '8.89 / 10.0',
};

export const EXPERIENCE = [
  {
    id: 'infosys-springboard',
    role: 'AI/ML Engineering Intern',
    company: 'Infosys Springboard — Virtual Internship 6.0',
    period: 'Aug 2025 – Oct 2025',
    mode: 'Remote',
    bullets: [
      'Processed 90,000+ football player records in Python using Pandas and Scikit-learn to normalize multi-season datasets.',
      'Engineered 39 predictive features from match metrics, transfer histories, injury logs, and 22,000+ social NLP posts.',
      'Architected a hybrid LSTM–XGBoost ensemble tuned via KerasTuner and RandomizedSearchCV, reaching 0.1166 normal RMSE.',
      'Shipped an interactive Streamlit web dashboard enabling mentors and stakeholders to run real-time valuation inference.',
    ],
    stack: ['Python', 'LSTM', 'XGBoost', 'Scikit-learn', 'NLP', 'Streamlit'],
    repoUrl: 'https://github.com/Antony-Rojes/infosys-springboard-6.0-internship',
  },
];

export const PROJECTS = [
  {
    id: 'ignitrron-26',
    number: '01',
    title: "IGNITRRON '26 — Symposium Cloud Platform",
    period: 'Aug 2026 – Sep 2026',
    badge: 'Production Infrastructure • 12 Countries',
    description:
      'Served 691K+ requests across 123.14K visits, delivering 86.73 GB of bandwidth to users across 12 countries. Achieved a 99.96% encrypted request rate (415K+ HTTP/3 requests), 93.80% CDN cache hit rate (98.66% cached bandwidth), and only 2 recorded 5xx errors during peak symposium traffic.',
    metrics: [
      { value: '691K+', label: 'Requests' },
      { value: '123.14K', label: 'Visits' },
      { value: '86.73 GB', label: 'Bandwidth' },
      { value: '93.80%', label: 'Cache Hit' },
    ],
    stack: ['Cloudflare Workers', 'Cloudflare KV', 'HTTP/3', 'JavaScript ES6+', 'HTML5', 'CSS3'],
    liveUrl: 'https://ignitrron26.kpriet.ac.in/',
    repoUrl: null,
  },
  {
    id: 'campus-freelancing',
    number: '02',
    title: 'Campus Freelancing Platform',
    period: 'Jul 2026 – Oct 2026 • Live',
    badge: 'Real-World Users • Role-Based Marketplace',
    description:
      'Role-based campus freelance marketplace connecting student freelancers, campus clients, and administrators. Built with modular ES modules and secured by Supabase Authentication and PostgreSQL Row-Level Security policies across Cloudflare and Firebase Hosting.',
    metrics: [
      { value: '3 Portals', label: 'Freelancer / Client / Admin' },
      { value: 'Supabase', label: 'PostgreSQL & RLS' },
      { value: 'Edge', label: 'Cloudflare + Firebase' },
      { value: 'Live', label: 'Real-World Users' },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Supabase (PostgreSQL, RLS)', 'Cloudflare', 'Firebase'],
    liveUrl: 'https://freelancers.freelancerskpriet.workers.dev/',
    repoUrl: 'https://github.com/Antony-Rojes/campus-freelancing-platform',
  },
  {
    id: 'cohorthub',
    number: '03',
    title: 'CohortHub — Student Class & Coding Analytics Portal',
    period: 'Jun 2026 – Jul 2026 • Live',
    badge: 'Real-World Users • Automated Leaderboard',
    description:
      'Centralized React and Firebase platform unifying academic resources, peer social directories, and weekly LeetCode coding leaderboards. Uses Google OAuth, protected React Router views, Cloud Firestore snapshots, and difficulty-weighted LeetCode GraphQL scoring.',
    metrics: [
      { value: 'OAuth', label: 'Firebase Google Auth' },
      { value: '8 Routes', label: 'Protected SPA Views' },
      { value: 'GraphQL', label: 'LeetCode Sync' },
      { value: 'Live', label: 'Real-World Users' },
    ],
    stack: ['React.js', 'React Router', 'Firebase Auth & Firestore', 'LeetCode GraphQL', 'Firebase Hosting'],
    liveUrl: 'https://csea-class-portal.web.app/',
    repoUrl: 'https://github.com/Antony-Rojes/cohorthub-student-class-coding-analytics-portal',
  },
  {
    id: 'real-report',
    number: '04',
    title: 'Real Report — Medical OCR & LLM Digitization',
    period: 'Mar 2026 – Apr 2026',
    badge: 'Flutter + Flask + Tesseract OCR',
    description:
      'OCR-to-LLM pipeline combining Tesseract OCR and OpenAI APIs to parse unstructured diagnostic lab reports into validated JSON schemas. Connected a cross-platform Flutter app to a Flask REST backend with Firebase Auth and Cloudinary document storage.',
    metrics: [
      { value: 'OCR', label: 'Tesseract Extraction' },
      { value: 'OpenAI', label: 'LLM Structuring' },
      { value: 'JSON', label: 'Validated Schemas' },
      { value: 'Flutter', label: 'Mobile + Flask API' },
    ],
    stack: ['Flutter', 'Flask', 'Tesseract OCR', 'OpenAI API', 'Cloudinary'],
    liveUrl: null,
    repoUrl: 'https://github.com/Antony-Rojes/rectify-ocr-perspective-corrected-document-scanner',
  },
  {
    id: 'med-and-ware',
    number: '05',
    title: 'Med & Ware — AI Healthcare & Triage Platform',
    period: 'Sep 2025 – Feb 2026',
    badge: '4 Severity Tiers • 3D WebGL',
    description:
      'Two-module digital health system combining a Firebase-backed awareness portal (3D Unity WebGL anatomy explorer, symptom guidance, vaccination tracking) with a TensorFlow/Keras & Flask triage API classifying cases into 4 priority tiers over normalized, indexed MySQL schemas.',
    metrics: [
      { value: '4 Tiers', label: 'Severity Triage' },
      { value: '3D WebGL', label: 'Anatomy Explorer' },
      { value: 'MySQL', label: 'Indexed Schemas' },
      { value: 'Keras', label: 'Flask ML Backend' },
    ],
    stack: ['Python (Flask)', 'TensorFlow/Keras', 'MySQL', 'Unity WebGL', 'Firebase'],
    liveUrl: null,
    repoUrl: 'https://github.com/Antony-Rojes/healthcare-awareness-patient-prioritization-platform',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    subtitle: 'Core programming & query languages',
    items: ['Python', 'Java', 'C++', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend & Mobile',
    subtitle: 'Interactive web & cross-platform UIs',
    items: ['React.js', 'Responsive UI', 'Flutter', 'Streamlit'],
  },
  {
    category: 'Backend & APIs',
    subtitle: 'Scalable services & API architectures',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'RESTful APIs', 'GraphQL'],
  },
  {
    category: 'Databases & Cloud',
    subtitle: 'Data modeling, edge compute & storage',
    items: ['MySQL', 'PostgreSQL', 'Supabase', 'Firebase (Firestore, Auth)', 'Cloudflare Workers & KV', 'Cloudinary'],
  },
  {
    category: 'AI, ML & LLM Systems',
    subtitle: 'Predictive modeling, NLP & voice AI',
    items: ['Scikit-learn', 'TensorFlow / Keras', 'XGBoost', 'LSTM', 'Groq (Whisper, Llama 3.1)', 'OpenAI API', 'NLP (TextBlob, VADER)', 'Tesseract OCR'],
  },
  {
    category: 'Tools & Practices',
    subtitle: 'Version control, containers & delivery',
    items: ['Git & GitHub', 'Docker (Fundamentals)', 'Postman', 'Linux / Bash', 'CI/CD', 'Agile'],
  },
];

/**
 * Credentials & Achievements
 * Verified certificates are placed first at the top.
 * Every item references an existing asset in public/assets/.
 */

export const CREDENTIALS = [
  // ==================================================
  // CERTIFICATIONS — 2025
  // ==================================================
  {
    id: 'ml-specialization',
    status: 'Certification',
    verified: true,
    title: 'Machine Learning Specialization',
    issuer: 'Stanford Online & DeepLearning.AI',
    year: '2025',
    description:
      'Completed the Stanford & DeepLearning.AI specialization covering supervised learning, neural networks, and recommender systems.',
    asset: 'assets/3.jpg',
    alt: 'Stanford DeepLearning.AI Machine Learning Specialization Certificate',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/V30O37K4H2N2',
  },
  {
    id: 'cert_2',
    status: 'Certification',
    verified: false,
    title: 'Industry 4.0 & Industrial IoT (Elite)',
    issuer: 'NPTEL — IIT Kharagpur',
    year: '2025',
    description:
      'Earned Elite certification from IIT Kharagpur covering Industrial IoT, cyber-physical systems, and edge analytics.',
    asset: 'assets/cert_2.jpg',
    alt: 'NPTEL IIT Kharagpur Industry 4.0 and IIoT Elite Certificate',
    verifyUrl: null,
  },
  {
    id: 'infosys-cert',
    status: 'Certification',
    verified: false,
    title: 'Infosys Springboard AI/ML 6.0',
    issuer: 'Infosys Springboard',
    year: '2025',
    description:
      'Completed Virtual Internship 6.0 delivering an LSTM–XGBoost valuation model and interactive Streamlit dashboard.',
    asset: 'assets/6.jpg',
    alt: 'Infosys Springboard Virtual Internship 6.0 Certificate',
    verifyUrl: null,
  },
  {
    id: 'google-startup',
    status: 'Certification',
    verified: false,
    title: 'Google Startup School',
    issuer: 'Google',
    year: '2025',
    description:
      'Completed Google Startup School modules on product validation, rapid prototyping, and scaling engineering teams.',
    asset: 'assets/8.jpg',
    alt: 'Google Startup School Certificate',
    verifyUrl: null,
  },
  {
    id: 'codetantra-java',
    status: 'Certification',
    verified: false,
    title: 'Java Programming & OOP',
    issuer: 'CodeTantra',
    year: '2025',
    description:
      'Completed structured object-oriented programming and algorithmic problem-solving coursework in Java.',
    asset: 'assets/5.jpg',
    alt: 'CodeTantra Java Programming Certificate',
    verifyUrl: null,
  },

  // ==================================================
  // CERTIFICATIONS — 2026
  // ==================================================
  {
    id: 'cert_1',
    status: 'Certification',
    verified: true,
    title: 'Advanced Learning Algorithms',
    issuer: 'Stanford Online & DeepLearning.AI',
    year: '2026',
    description:
      'Deep-dive into neural networks, TensorFlow, decision trees, random forests, and XGBoost ensemble tuning.',
    asset: 'assets/cert_1.jpg',
    alt: 'Stanford DeepLearning.AI Advanced Learning Algorithms Certificate',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/0MAAQCCCXA4U',
  },
  {
    id: 'ibm-ml-python',
    status: 'Certification',
    verified: true,
    title: 'Machine Learning with Python',
    issuer: 'IBM (Coursera)',
    year: '2026',
    description:
      'Applied regression, classification, clustering, and model evaluation pipelines using Python and Scikit-learn.',
    asset: 'assets/2.jpg',
    alt: 'IBM Machine Learning with Python Certificate',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/9VAW8D67XD0Y',
  },
  {
    id: 'cisco-networking',
    status: 'Certification',
    verified: true,
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    description:
      'Foundational networking certification covering IP addressing, protocols, routing, and modern network architecture.',
    asset: 'assets/4.jpg',
    alt: 'Cisco Networking Basics Certificate',
    verifyUrl: 'https://www.credly.com/badges/c489bf81-131d-4805-862e-02247968c472/public_url',
  },
  {
    id: 'cert_3',
    status: 'Certification',
    verified: false,
    title: 'Digital Transformation (Elite)',
    issuer: 'NPTEL — IIT Roorkee',
    year: '2026',
    description:
      'Earned Elite certification (81% consolidated score) in Digital Transformation and Technological Innovation.',
    asset: 'assets/cert_3.jpg',
    alt: 'NPTEL IIT Roorkee Digital Transformation Elite Certificate',
    verifyUrl: null,
  },
  {
    id: 'samsung-ai',
    status: 'Certification',
    verified: false,
    title: 'Artificial Intelligence Training',
    issuer: 'Samsung Innovation Campus',
    year: '2026',
    description:
      'Industry-focused Artificial Intelligence training covering machine learning foundations and applied project development.',
    asset: 'assets/1.jpg',
    alt: 'Samsung Innovation Campus Artificial Intelligence Certificate',
    verifyUrl: null,
  },

  // ==================================================
  // ACHIEVEMENTS — 2025
  // ==================================================
  {
    id: 'achievement_4',
    status: 'Achievement',
    verified: false,
    title: 'AAVISHKAR ’25 — 1st Place',
    issuer: 'Coimbatore Institute of Technology',
    year: '2025',
    description:
      'Won 1st Place in the Open Theme presentation at the AAVISHKAR ’25 National Level Technical Symposium.',
    asset: 'assets/achievement_4.jpg',
    alt: 'CIT AAVISHKAR 25 Open Theme Certificate of Appreciation',
    verifyUrl: null,
  },

  // ==================================================
  // ACHIEVEMENTS — 2026
  // ==================================================
  {
    id: 'achievement_1',
    status: 'Achievement',
    verified: false,
    title: 'HackNEX 2026 — 5th Prize',
    issuer: 'Karunya Deemed University',
    year: '2026',
    description:
      'Secured 5th Prize out of 450+ teams and 1,500+ participants in a 24-hour national MNC-sponsored hackathon.',
    asset: 'assets/achievement_1.jpg',
    alt: 'HackNEX 2026 5th Place Certificate',
    verifyUrl: null,
  },
  {
    id: 'hackathon-360-3',
    status: 'Achievement',
    verified: false,
    title: 'International Hackathon 360° 3.0',
    issuer: 'KPR Institute of Engineering & Technology',
    year: '2026',
    description:
      'Developed an innovative full-stack & AI solution and won 1st Place at the International Level Hackathon 360° 3.0.',
    asset: 'assets/9.jpg',
    alt: 'International Hackathon 360 3.0 1st Place Certificate',
    verifyUrl: null,
  },
  {
    id: 'technova-26',
    status: 'Achievement',
    verified: false,
    title: "TECHNOVA '26 — Top 20 Finalist",
    issuer: 'Coimbatore Institute of Technology',
    year: '2026',
    description:
      'Ranked among the Top 20 finalists out of 300+ competing teams at the TECHNOVA National Hackathon.',
    asset: 'assets/14.jpg',
    alt: 'TECHNOVA 26 National Hackathon Top 20 Finalist Certificate',
    verifyUrl: null,
  },
  {
    id: 'ai-healthx',
    status: 'Achievement',
    verified: false,
    title: 'AI HealthX 2026 — Top 48',
    issuer: 'Healthcare AI Challenge',
    year: '2026',
    description:
      'Selected among the Top 48 teams for designing AI-driven healthcare triage and clinical awareness solutions.',
    asset: 'assets/10.jpg',
    alt: 'AI HealthX 2026 Top 48 Certificate',
    verifyUrl: null,
  },
  {
    id: 'innovsense-26',
    status: 'Achievement',
    verified: false,
    title: 'InnovSense 2026 Award',
    issuer: 'KPR Institute of Engineering & Technology',
    year: '2026',
    description:
      'Recognized for building the Med & Ware AI healthcare platform addressing practical clinical prioritization challenges.',
    asset: 'assets/11.jpeg',
    alt: 'InnovSense 2026 Med and Ware Innovation Award',
    verifyUrl: null,
  },
  {
    id: 'achievement_6',
    status: 'Achievement',
    verified: false,
    title: 'Active Peer Tutor Appreciation',
    issuer: 'KPRIET Student Affairs',
    year: '2026',
    description:
      'Appreciated for dedicated service as an Active Peer Tutor mentoring 60+ peers in core computer science subjects.',
    asset: 'assets/achievement_6.jpg',
    alt: 'Active Peer Tutor Appreciation Certificate KPRIET',
    verifyUrl: null,
  },

  // ==================================================
  // PARTICIPATIONS — 2025
  // ==================================================
  {
    id: 'achievement_3',
    status: 'Participation',
    verified: false,
    title: 'AAVISHKAR ’25 — Paper Presentation',
    issuer: 'Coimbatore Institute of Technology',
    year: '2025',
    description:
      'Presented research on the RFID Emergency Braking System at the AAVISHKAR ’25 National Technical Symposium.',
    asset: 'assets/achievement_3.jpg',
    alt: 'CIT AAVISHKAR 25 RFID Emergency Braking System Participation Certificate',
    verifyUrl: null,
  },
  {
    id: 'ieee-xtreme',
    status: 'Participation',
    verified: false,
    title: 'IEEE Xtreme 19.0',
    issuer: 'IEEE',
    year: '2025',
    description:
      'Competed in the 24-hour global algorithmic programming competition focused on data structures and problem-solving.',
    asset: 'assets/7.jpg',
    alt: 'IEEE Xtreme 19.0 Global Programming Competition Certificate',
    verifyUrl: null,
  },

  // ==================================================
  // PARTICIPATIONS — 2026
  // ==================================================
  {
    id: 'hackathon-360-4',
    status: 'Participation',
    verified: false,
    title: 'International Hackathon 360° 4.0',
    issuer: 'KPR Institute of Engineering & Technology',
    year: '2026',
    description:
      'Qualified through Round 1 and contributed rapid-prototyping architecture during the international hackathon.',
    asset: 'assets/13.jpg',
    alt: 'International Hackathon 360 4.0 Certificate',
    verifyUrl: null,
  },
];
