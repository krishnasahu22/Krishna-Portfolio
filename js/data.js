/**
 * Portfolio Configuration & Editable Data
 *
 * Synced with Krishna Sahu's resume.
 * To link your raw PDF file directly, place it in assets/ (e.g. "assets/Krishna_Sahu_Resume.pdf")
 * and update profile.links.resume below.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Krishna Sahu",
    email: "krishnasahu9446@gmail.com",
    phone: "+91 99228 94459",
    location: "Nagpur, India",
    links: {
      // Add your GitHub profile URL when ready
      github: "https://github.com/krishnasahu22",
      linkedin: "https://www.linkedin.com/in/krishna-sahu-b5b142290/",
      // Opens the formatted printable resume page; swap to "assets/Krishna_Sahu_Resume.pdf" if you add a PDF file
      resume: "resume.html"
    },
    // Web3Forms POST endpoint and access key for contact form submissions
    formEndpoint: "https://api.web3forms.com/submit",
    access_key: "ad6ad9ce-fdde-4edf-b7fd-0c8031b5e595"
  },

  projectCategories: [
    "All",
    "AI / ML",
    "Computer Vision",
    "Full-Stack AI"
  ],

  projects: [
    {
      id: "groundvision-ml",
      title: "GroundVision-ML",
      badge: "AI / ML • Environmental Forecasting",
      category: "AI / ML",
      meta: "Jul 2026 – Dec 2026 • Machine Learning & Visualization",
      description:
        "Developed an ML system to forecast groundwater levels and assess regional groundwater risk using historical and environmental data, paired with an interactive map-based visualization classifying regions as Safe, Semi-Critical, Critical, and Over-Exploited.",
      highlights: [
        { label: "Risk Tiers", value: "Safe, Semi-Critical, Critical & Over-Exploited" },
        { label: "Visualization", value: "Interactive Map-Based Regional Dashboard" }
      ],
      tech: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "OpenCV",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision"
      ],
      visualType: "forecast",
      image: "",
      githubUrl: "",
      demoUrl: ""
    },
    {
      id: "screenguard-ai",
      title: "ScreenGuard-AI",
      badge: "Computer Vision • Digital Forensics",
      category: "Computer Vision",
      meta: "Sep 2026 • ELA & CNN Classification",
      description:
        "Developed a digital image-forensics system to detect manipulated and tampered screenshots using Error Level Analysis (ELA), noise analysis, and pixel-level features, with ML/CNN-based classification to distinguish authentic from tampered screenshots.",
      highlights: [
        { label: "Forensic Signals", value: "ELA, Noise Analysis & Pixel-Level Features" },
        { label: "Model Pipeline", value: "ML / CNN Authenticity Classification" }
      ],
      tech: ["Python", "OpenCV", "Scikit-learn", "TensorFlow", "PyTorch"],
      visualType: "forensics",
      image: "",
      githubUrl: "",
      demoUrl: ""
    },
    {
      id: "ai-resume-screening-system",
      title: "AI-Powered Resume Screening System",
      badge: "Full-Stack AI • Recruitment Tech",
      category: "Full-Stack AI",
      meta: "Jul 2026 • Parsing, Matching & Ranking",
      description:
        "Developed an AI-powered application for automated resume parsing, information extraction, job matching, and candidate ranking, complete with an interactive dashboard for streamlined resume evaluation.",
      highlights: [
        { label: "Core Capabilities", value: "Parsing, Extraction, Matching & Ranking" },
        { label: "Interface", value: "Interactive Candidate Evaluation Dashboard" }
      ],
      tech: ["React.js", "TypeScript", "Tailwind CSS", "TanStack Start", "Vite"],
      visualType: "screening",
      image: "",
      githubUrl: "",
      demoUrl: ""
    },
    {
      id: "emovision",
      title: "EMOVISION",
      badge: "Computer Vision • Live Face Emotion Detector",
      category: "Computer Vision",
      meta: "Sep 2025 • Real-Time Webcam Analysis",
      description:
        "Developed a real-time facial emotion detection system with live webcam capture and AI-based emotion analysis, featuring an interactive dashboard with emotion classification, confidence scores, and detection logs.",
      highlights: [
        { label: "Capture", value: "Live Browser Webcam API Stream" },
        { label: "Telemetry", value: "Emotion Classification, Confidence & Logs" }
      ],
      tech: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Webcam API",
        "Facial Emotion Analysis",
        "AI"
      ],
      visualType: "vision",
      image: "",
      githubUrl: "",
      demoUrl: ""
    }
  ]
};
