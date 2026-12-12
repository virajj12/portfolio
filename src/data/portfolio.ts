export const SITE_URL = "https://virajjain.vercel.app";

export type ProjectItem = {
  slug: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  highlights: string[];
  github: string;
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
  location: "Karnataka, India",
  hero: {
    greeting: "Hi, I'm",
    roles: [
      "Computer Science Engineering Student",
      "Full-Stack Developer",
      "ML & Data Enthusiast",
    ],
    valueProp:
      "Building data-driven, real-world applications with Python, Java, and full-stack web technologies.",
  },
  about: {
    bio: "I am a Computer Science Engineering student at Alva's Institute of Engineering and Technology with a strong foundation in Python, Java, and full-stack web technologies. I am passionate about turning data into real-world impact through algorithmic thinking and machine learning concepts. My goal is to build scalable, data-driven applications that solve complex problems.",
    stats: {
      cgpa: "7.81",
      institute: "Alva's Institute of Engineering and Technology",
      location: "Karnataka, India",
    },
    education: [
      {
        degree: "B.E. Computer Science",
        institution: "School of Computer Engineering, Alva's Institute of Engineering and Technology",
        score: "CGPA 7.81",
        year: "Pursuing",
      },
      {
        degree: "PUC",
        institution: "Jain Junior College, Moodubidri, Karnataka",
        score: "89.33%",
        year: "2021–2023",
      },
      {
        degree: "SSLC",
        institution: "Blossom English Medium School, Belvai, Karnataka",
        score: "94.56%",
        year: "2021",
      },
    ],
  },
  skills: [
    {
      category: "Core Technologies",
      items: ["Java", "React.js", "JavaScript", "Python", "C", "HTML5", "CSS3"],
    },
    {
      category: "Databases & Cloud",
      items: ["SQL", "MongoDB", "SQLite", "Firebase", "Vercel"],
    },
    {
      category: "Web, Integration & Data Engineering",
      items: ["Node.js", "FastAPI", "Streamlit", "Pandas", "NumPy"],
    },
    {
      category: "Certifications",
      items: ["Infosys Springboard – Associate in IT Foundation Skills (Java)", "DSA", "DBMS", "NoSQL"],
    },
  ],
  projects: [
    {
      slug: "college-connect",
      title: "College Connect",
      category: "Full-Stack Web Application",
      tech: ["Node.js", "Express.js", "MongoDB", "React"],
      description:
        "Centralized platform for academic notifications with JWT-secured role-based access control for faculty to manage announcements, plus a dynamic filterable React feed for curriculum updates.",
      highlights: [
        "JWT-authenticated role-based access control separating faculty publishing permissions from student views.",
        "Dynamic filterable React feed for real-time academic and curriculum announcements.",
        "RESTful Node.js and Express.js backend backed by MongoDB.",
      ],
      github: "https://github.com/virajj12/College-Connect",
      live: "https://college-connect-alvas.vercel.app",
      featured: true,
    },
    {
      slug: "habit-tracker-pro",
      title: "Habit Tracker Pro",
      category: "Full-Stack Productivity Platform",
      tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      description:
        "Full-stack habit management platform with secure authentication, role-based database models, and custom React heatmap components for visualizing daily logs.",
      highlights: [
        "Secure user authentication paired with role-based MongoDB data models.",
        "Custom React heatmap visualization components to track daily habit consistency.",
        "Responsive Tailwind CSS interface deployed on Vercel/Azure cloud hosting.",
      ],
      github: "https://github.com/virajj12/habit-tracker-pro",
      live: "https://habit-tracker-pro-azure.vercel.app/",
      featured: false,
    },
    {
      slug: "securevault",
      title: "SecureVault",
      category: "Applied Cryptography & Security",
      tech: ["Python", "Streamlit", "SQLite", "Cryptography"],
      description:
        "Security platform using AES-256 encryption and a real-time audit trail, with blind indexing via HMAC trapdoors enabling searchable encrypted data without ever exposing plaintext.",
      highlights: [
        "AES-256 symmetric encryption for stored sensitive records in SQLite.",
        "Blind indexing with HMAC trapdoors allowing search queries over encrypted fields without exposing plaintext.",
        "Real-time audit trail logging access and cryptographic operations in Streamlit.",
      ],
      github: "https://github.com/virajj12/securevault",
      featured: true,
    },
    {
      slug: "smart-hotel-monitoring-system",
      title: "Smart Hotel Monitoring System",
      category: "Computer Vision & FastAPI",
      tech: ["Python", "FastAPI", "YOLO", "OpenCV"],
      description:
        "Computer-vision system (YOLO) for real-time kitchen hygiene monitoring — detects pests and dress-code violations and triggers threaded SMTP email alerts with snapshot evidence.",
      highlights: [
        "Real-time YOLO and OpenCV inference pipeline for kitchen hygiene compliance.",
        "Automated detection of pests and staff dress-code violations.",
        "Threaded SMTP email alert dispatch attaching captured snapshot evidence via FastAPI.",
      ],
      github: "https://github.com/vinith-0430/Smart-hotel-monitoring-system",
      featured: false,
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      title: "Promotion Team Lead",
      organization: "Xypheria (National Level Hackathon)",
      description:
        "Spearheaded digital promotion, driving 100,000+ dashboard views and maximizing participation through data-driven strategy.",
    },
    {
      title: "Video Editor & Social Media Team",
      organization: "TEDx AIET",
      description:
        "Produced engaging promotional content with a multidisciplinary team, amplifying the event's digital footprint.",
    },
    {
      title: "Event Branding & Digital Promotion",
      organization: "Various College Events",
      description:
        "Directed social media strategy and designed visual assets for major college events.",
    },
  ],
  faqs: [
    {
      question: "Who is Viraj Jain?",
      answer:
        "Viraj Jain is a Computer Science Engineering student at Alva's Institute of Engineering and Technology in Karnataka, India, and a Full-Stack Developer focused on Python, Java, React, Next.js, Node.js, and applied machine learning.",
    },
    {
      question: "What technologies and stacks does Viraj Jain specialize in?",
      answer:
        "Viraj works with Java, Python, JavaScript, C, React.js, Node.js, FastAPI, Streamlit, Pandas, NumPy, SQL, MongoDB, SQLite, Firebase, and Vercel, alongside foundational certifications in Java, DSA, DBMS, and NoSQL.",
    },
    {
      question: "What are Viraj Jain's notable software engineering projects?",
      answer:
        "Notable projects include College Connect (a JWT-secured academic notification platform using React, Node.js, and MongoDB), SecureVault (AES-256 encrypted storage with HMAC blind indexing), Habit Tracker Pro, and a YOLO/FastAPI Smart Hotel Monitoring System.",
    },
    {
      question: "How can I view Viraj Jain's resume or get in touch?",
      answer:
        "You can view the interactive resume page or download the PDF directly on the site, reach out via the contact form, or connect on GitHub (virajj12) and LinkedIn (viraj-jain25).",
    },
  ] satisfies FaqItem[],
};
