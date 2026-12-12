import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FolderGit2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PORTFOLIO_DATA, SITE_URL } from "@/data/portfolio";
import { ProjectStructuredData } from "@/components/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    title: `${project.title} — ${project.category}`,
    description: project.description,
    keywords: [project.title, project.category, ...project.tech, PORTFOLIO_DATA.name],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${PORTFOLIO_DATA.name}`,
      description: project.description,
      url,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${PORTFOLIO_DATA.name}`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PORTFOLIO_DATA.projects.filter((item) => item.slug !== project.slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProjectStructuredData project={project} />
      <main className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/#projects" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{project.title}</span>
        </nav>

        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-8"
        >
          <ArrowLeft size={16} />
          Back to all projects
        </Link>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-4">
            <FolderGit2 size={14} />
            {project.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 hover:border-primary/50 hover:bg-white/10 transition-colors font-medium"
            >
              <FaGithub size={18} />
              View Source on GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Open Live Demo
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>

        {/* Highlights */}
        <section className="mb-12 rounded-2xl bg-white/5 border border-white/10 p-6 md:p-8">
          <h2 className="text-2xl font-heading font-bold mb-5">Key Technical Highlights</h2>
          <ul className="space-y-4">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-2xl font-heading font-bold mb-4">Technology Stack</h2>
          <ul className="flex flex-wrap gap-3">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Internal links to other projects */}
        <section className="pt-10 border-t border-white/10">
          <h2 className="text-2xl font-heading font-bold mb-6">More Projects by {PORTFOLIO_DATA.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors block"
              >
                <span className="text-xs font-mono text-primary block mb-2">{item.category}</span>
                <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
