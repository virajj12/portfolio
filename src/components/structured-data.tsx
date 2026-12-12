import { PORTFOLIO_DATA, ProjectItem, SITE_URL } from "@/data/portfolio";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeStructuredData() {
  const allSkills = PORTFOLIO_DATA.skills.flatMap((group) => group.items);

  const graphData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PORTFOLIO_DATA.name,
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#profile-image`,
          url: `${SITE_URL}/viraj.png`,
          caption: `${PORTFOLIO_DATA.name} — Full-Stack Developer & Computer Science Student`,
        },
        jobTitle: "Full-Stack Developer & Computer Science Engineering Student",
        description: PORTFOLIO_DATA.about.bio,
        email: `mailto:${PORTFOLIO_DATA.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Moodbidri",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PORTFOLIO_DATA.about.stats.institute,
        },
        knowsAbout: allSkills,
        sameAs: [PORTFOLIO_DATA.github, PORTFOLIO_DATA.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PORTFOLIO_DATA.name} Portfolio`,
        description:
          "Developer portfolio of Viraj Jain showcasing full-stack web engineering, applied cryptography, computer vision, and data-driven software projects.",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PORTFOLIO_DATA.name} | Full-Stack Developer & Computer Science Student`,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Selected Software Engineering Projects by Viraj Jain",
        itemListElement: PORTFOLIO_DATA.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: `${SITE_URL}/projects/${project.slug}`,
            author: {
              "@id": `${SITE_URL}/#person`,
            },
            keywords: project.tech.join(", "),
            ...(project.github ? { codeRepository: project.github } : {}),
            ...(project.live ? { mainEntityOfPage: project.live } : {}),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: PORTFOLIO_DATA.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return <JsonLdScript data={graphData} />;
}

export function ProjectStructuredData({ project }: { project: ProjectItem }) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;

  const graphData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
      {
        "@type": project.github ? "SoftwareSourceCode" : "WebSite",
        name: project.title,
        description: project.description,
        url: projectUrl,
        ...(project.github ? { codeRepository: project.github } : {}),
        ...(project.github ? { programmingLanguage: project.tech } : { keywords: project.tech.join(", ") }),
        author: {
          "@type": "Person",
          name: PORTFOLIO_DATA.name,
          url: SITE_URL,
        },
        ...(project.live ? { mainEntityOfPage: project.live } : {}),
      },
    ],
  };

  return <JsonLdScript data={graphData} />;
}

export function ResumeStructuredData() {
  const graphData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Resume",
            item: `${SITE_URL}/resume`,
          },
        ],
      },
      {
        "@type": "WebPage",
        name: `Resume | ${PORTFOLIO_DATA.name}`,
        url: `${SITE_URL}/resume`,
        description: `Academic background, technical skills, software engineering projects, and leadership experience of ${PORTFOLIO_DATA.name}.`,
        mainEntity: {
          "@type": "Person",
          name: PORTFOLIO_DATA.name,
          url: SITE_URL,
          sameAs: [PORTFOLIO_DATA.github, PORTFOLIO_DATA.linkedin],
        },
      },
    ],
  };

  return <JsonLdScript data={graphData} />;
}
