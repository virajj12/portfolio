export const SITE_URL = "https://virajjain.vercel.app";

export type ProjectItem = {
  slug: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  highlights: string[];
  github?: string;
  live?: string;
  featured: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const PORTFOLIO_DATA = {
  name: "Viraj Jain",
  siteUrl: SITE_URL,
  email: "vjvirajjain122005@gmail.com",
  github: "https://github.com/virajj12",
  linkedin: "https://linkedin.com/in/viraj-jain25",
  location: "Moodbidri, Karnataka, India",
  hero: {
    greeting: "Hi, I'm",
    roles: [
      "Final-Year CS Engineering Student",
      "Full-Stack Developer",
      "Backend & Computer Vision Builder",
    ],
    valueProp:
      "Building full-stack web applications, REST APIs, and applied AI systems with Python, TypeScript, Next.js, and FastAPI.",
  },
  about: {
    bio: "I am a final-year B.E. Computer Science Engineering student at Alva's Institute of Engineering and Technology (CGPA 7.81). I have built and deployed full-stack web applications and REST APIs in Python and JavaScript/TypeScript—including a live production website as sole developer and a secure, role-based MERN platform. Strong in backend development, databases, and debugging, I focus on building reliable, scalable software.",
    stats: {
      cgpa: "7.81",
      institute: "Alva's Institute of Engineering and Technology (AIET)",
      location: "Moodbidri, Karnataka, India",
    },
    education: [
      {
        degree: "B.E. Computer Science Engineering",
        institution: "Alva's Institute of Engineering and Technology (AIET)",
        score: "CGPA 7.81",
        year: "2027",
        coursework:
          "Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Software Engineering",
      },
      {
        degree: "PUC (Higher Secondary)",
        institution: "Jain Junior College, Moodbidri",
        score: "89.33%",
        year: "2021–2023",
      },
      {
        degree: "SSLC (Secondary School)",
        institution: "Blossom English Medium School",
        score: "94.56%",
        year: "2021",
      },
    ],
  },
  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "C", "SQL", "HTML", "CSS"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "Asynchronous Programming",
        "Multithreading",
      ],
    },
    {
      category: "Databases & Platforms",
      items: ["MongoDB", "SQLite", "Git", "GitHub", "Linux", "Postman", "Vercel"],
    },
    {
      category: "Security",
      items: [
        "AES-256 Encryption",
        "HMAC",
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
      ],
    },
    {
      category: "AI & Computer Vision",
      items: ["YOLOv8", "OpenCV", "Object Detection"],
    },
  ],
  projects: [
    {
      slug: "college-connect",
      title: "College Connect",
      category: "Role-Based Collaboration Platform",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      description:
        "Full-stack MERN collaboration and academic notifications platform featuring role-based access control (RBAC), JWT authentication, and indexed MongoDB queries for responsive REST API calls.",
      highlights: [
        "Developed a full-stack MERN application with role-based access control (RBAC) and JWT authentication.",
        "Designed MongoDB schemas and indexed queries for reliable data persistence and responsive REST API calls.",
        "Built a filterable React.js interface for students and faculty announcements.",
      ],
      github: "https://github.com/virajj12/College-Connect",
      live: "https://college-connect-alvas.vercel.app",
      featured: true,
    },
    {
      slug: "verspektive",
      title: "VerspeKtive",
      category: "Multi-Brand Media Company Website",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Vercel"],
      description:
        "Production website designed and built as sole developer for a media and production company covering video production, studio rentals, and sub-brands, featuring Framer Motion and GSAP scroll animations.",
      highlights: [
        "Designed and built, as sole developer, a responsive website for a media and production company covering video production, studio rentals, and several sub-brands.",
        "Built animated, component-based pages in Next.js and TypeScript, with Tailwind CSS styling and Framer Motion and GSAP scroll animations.",
        "Deployed the site to production on Vercel at theverspektive.com (verspektive.in).",
      ],
      live: "https://theverspektive.com",
      featured: true,
    },
    {
      slug: "smart-hotel-monitoring-system",
      title: "Smart Hotel Monitoring System",
      category: "Real-Time PPE & Hygiene Violation Detection",
      tech: ["Python", "FastAPI", "YOLOv8", "OpenCV", "MongoDB", "React.js"],
      description:
        "FastAPI backend and React dashboard detecting PPE and hygiene violations in hotel kitchens using YOLOv8 and OpenCV at ~18 FPS with ~1.8s end-to-end alert latency and multithreaded notifications; co-authored an IEEE-format paper.",
      highlights: [
        "Built a FastAPI backend and React dashboard that detects PPE and hygiene violations in hotel kitchens using YOLOv8 and OpenCV, running at about 18 FPS with about 1.8 s end-to-end alert latency on a GTX 1650.",
        "Implemented asynchronous multithreaded notification delivery so alerts never block the main processing thread.",
        "Co-authored an IEEE-format research paper documenting the system architecture and detection pipeline.",
      ],
      github: "https://github.com/vinith-0430/Smart-hotel-monitoring-system",
      featured: true,
    },
    {
      slug: "securevault",
      title: "SecureVault",
      category: "Encrypted Credential Manager",
      tech: ["Python", "Streamlit", "SQLite", "AES-256"],
      description:
        "Encrypted credential manager using AES-256 encryption and HMAC-based blind indexing so credentials never appear in plaintext in the database or logs, backed by audit logging and secure SDLC practices.",
      highlights: [
        "Built a credential manager using AES-256 encryption and HMAC-based blind indexing so credentials never appear in plaintext in the database or logs.",
        "Added audit logging, input validation, and modular error handling following secure SDLC practices.",
        "Backed encrypted record persistence with SQLite and an interactive Streamlit interface.",
      ],
      github: "https://github.com/virajj12/securevault",
      featured: true,
    },
    {
      slug: "habit-tracker-pro",
      title: "Habit Tracker Pro",
      category: "Analytics Dashboard",
      tech: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
      description:
        "Full-stack analytics dashboard with a custom React heatmap and REST APIs that aggregate and visualize user habit trends.",
      highlights: [
        "Built a full-stack dashboard with a custom React heatmap and REST APIs that aggregate and visualize user habit trends.",
        "Backed user habit logs and analytics with Node.js and MongoDB.",
        "Styled a responsive interface with Tailwind CSS deployed to cloud hosting.",
      ],
      github: "https://github.com/virajj12/habit-tracker-pro",
      live: "https://habit-tracker-pro-azure.vercel.app/",
      featured: false,
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      title: "Promotion Team Lead",
      organization: "Xypheria National Hackathon",
      description:
        "Led outreach that drove 150,000+ platform views; managed task distribution and deadlines across the team.",
    },
    {
      title: "Media & Production Team",
      organization: "TEDx AIET",
      description:
        "Scripted and edited video content to event quality standards.",
    },
    {
      title: "Technical Event Operations",
      organization: "Alva's Institute of Engineering and Technology",
      description:
        "Coordinated workshop scheduling, logistics, and setup.",
    },
  ],
  faqs: [
    {
      question: "Who is Viraj Jain?",
      answer:
        "Viraj Jain is a final-year B.E. Computer Science Engineering student (CGPA 7.81) at Alva's Institute of Engineering and Technology in Moodbidri, Karnataka, India, and a Full-Stack Developer focused on Python, JavaScript/TypeScript, React, Next.js, Node.js, and FastAPI.",
    },
    {
      question: "What technologies and stacks does Viraj Jain specialize in?",
      answer:
        "Viraj works with Python, JavaScript, TypeScript, C, SQL, HTML, CSS, React.js, Next.js, Tailwind CSS, Node.js, Express.js, FastAPI, MongoDB, SQLite, YOLOv8, OpenCV, and security tooling including AES-256 encryption, HMAC, JWT authentication, and RBAC.",
    },
    {
      question: "What are Viraj Jain's notable software engineering projects?",
      answer:
        "Notable projects include VerspeKtive (a live Next.js/TypeScript production website built as sole developer), College Connect (a role-based MERN platform with JWT), Smart Hotel Monitoring System (FastAPI, YOLOv8, and OpenCV at ~18 FPS), SecureVault (AES-256 and HMAC blind-indexed credential manager), and Habit Tracker Pro.",
    },
    {
      question: "How can I view Viraj Jain's resume or get in touch?",
      answer:
        "You can view the HTML resume page at /resume, download the PDF directly from the site, send a message through the contact form, or connect on GitHub (virajj12) and LinkedIn (viraj-jain25).",
    },
  ] satisfies FaqItem[],
};
