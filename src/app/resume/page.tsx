import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PORTFOLIO_DATA, SITE_URL } from "@/data/portfolio";
import { ResumeStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${PORTFOLIO_DATA.name} — Final-year B.E. Computer Science Engineering student and Full-Stack Developer skilled in Python, JavaScript, TypeScript, React, Next.js, Node.js, FastAPI, and YOLOv8.`,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: `Resume | ${PORTFOLIO_DATA.name}`,
    description: `Education, technical skills, projects, and leadership experience of ${PORTFOLIO_DATA.name}.`,
    url: `${SITE_URL}/resume`,
    type: "profile",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ResumeStructuredData />
      <main className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">Resume</span>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <a
            href="/resume.pdf"
            download="Viraj_Jain_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Download size={16} />
            Download PDF Resume
          </a>
        </div>

        <header className="pb-8 mb-10 border-b border-white/10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-3">
            {PORTFOLIO_DATA.name}
          </h1>
          <p className="text-xl text-primary font-heading font-medium mb-4">
            Final-Year B.E. Computer Science Engineering Student & Full-Stack Developer
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            {PORTFOLIO_DATA.about.bio}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-primary" />
              {PORTFOLIO_DATA.location}
            </span>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail size={15} className="text-primary" />
              {PORTFOLIO_DATA.email}
            </a>
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <FaGithub size={15} className="text-primary" />
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <FaLinkedin size={15} className="text-primary" />
              LinkedIn
            </a>
          </div>
        </header>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold mb-6">Education</h2>
          <div className="space-y-4">
            {PORTFOLIO_DATA.about.education.map((edu) => (
              <div
                key={edu.degree}
                className="p-5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-heading font-bold text-lg">{edu.degree}</h3>
                  <p className="text-muted-foreground text-sm">{edu.institution}</p>
                  {"coursework" in edu && edu.coursework && (
                    <p className="text-xs text-muted-foreground mt-1.5">
                      Relevant Coursework: {edu.coursework}
                    </p>
                  )}
                </div>
                <div className="sm:text-right">
                  <span className="text-primary font-mono text-sm block">{edu.year}</span>
                  <span className="text-sm font-medium">{edu.score}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold mb-6">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div key={group.category} className="p-5 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-heading font-bold text-base text-primary mb-3">{group.category}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {group.items.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-bold mb-6">Projects</h2>
          <div className="space-y-4">
            {PORTFOLIO_DATA.projects.map((project) => (
              <div key={project.slug} className="p-5 rounded-xl bg-white/5 border border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-heading font-bold text-lg hover:text-primary transition-colors"
                  >
                    {project.title}
                  </Link>
                  <span className="text-xs font-mono text-primary">{project.tech.join(", ")}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-2xl font-heading font-bold mb-6">Experience & Extracurriculars</h2>
          <div className="space-y-4">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <div key={exp.title} className="p-5 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-heading font-bold text-lg">{exp.title}</h3>
                <p className="text-sm text-primary font-medium mb-2">{exp.organization}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
