import {
  ArrowUpRight,
  Briefcase,
  CheckSquare,
  Code2,
  Download,
  GitBranch,
  Layout,
  Mail,
  Phone,
  Server,
  Terminal,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BookingSystemPreview } from './components/BookingSystemPreview';
import {
  APPROACH_ITEMS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  IMPACT_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/resume';

const SKILL_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  tools: Terminal,
  testing: CheckSquare,
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 animate-enter">
              <div className="inline-flex items-center gap-2 text-[13px] text-[#a3a9b8]">
                <span className="h-2 w-2 rounded-full bg-[#4cc38a]" />
                <span>{PROFILE.status}</span>
              </div>

              <h1 className="mt-5 text-[36px] md:text-[52px] font-medium leading-[1.06] tracking-[-0.025em] text-[#eef0f5]">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-[36rem] text-[16px] md:text-[18px] leading-[1.6] text-[#a3a9b8]">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#eef0f5] px-5 text-[14px] font-medium text-[#0b0d14] hover:bg-[#dce0ea] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  Get in touch
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1a1e28] border border-white/[0.08] px-5 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  <GitBranch className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                  View GitHub
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 animate-enter" style={{ animationDelay: '60ms' }}>
              <BookingSystemPreview />
            </div>
          </div>

          {/* Impact Metrics */}
          <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6"
              >
                <p className="font-mono text-[28px] md:text-[32px] font-medium leading-none text-[#eef0f5] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-3 text-[14px] font-medium text-[#eef0f5]">{metric.label}</p>
                <p className="mt-1 text-[13px] text-[#8b93a7]">{metric.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience" className="border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                Work experience
              </h2>
              <p className="mt-2 text-[15px] text-[#a3a9b8]">
                Production systems across travel-tech booking, enterprise finance approvals, and CRM workflows.
              </p>
            </div>

            <div className="mt-10 space-y-6">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6 md:p-8"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                    <div>
                      <h3 className="text-[20px] font-medium text-[#eef0f5]">{exp.role}</h3>
                      <p className="mt-0.5 text-[15px] text-[#a3a9b8]">{exp.company}</p>
                    </div>
                    <span className="font-mono text-[13px] text-[#8b93a7] tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.6] text-[#a3a9b8]">{exp.summary}</p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {exp.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/[0.06] bg-[#07080d] p-4"
                      >
                        <p className="text-[14px] font-medium text-[#eef0f5]">{item.label}</p>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-[#a3a9b8]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#1a1e28] px-2.5 py-1 font-mono text-[12px] text-[#a3a9b8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                Selected projects
              </h2>
              <p className="mt-2 text-[15px] text-[#a3a9b8]">
                Shipped full-stack and frontend applications with live deployments and public repositories.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.index}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11141c] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[12px] text-[#38bdf8] tabular-nums">
                        {project.index}
                      </span>
                      <span className="font-mono text-[12px] text-[#8b93a7]">
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[20px] font-medium text-[#eef0f5]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#a3a9b8]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#a3a9b8]"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8b93a7]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#1a1e28] px-2.5 py-1 font-mono text-[12px] text-[#a3a9b8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#eef0f5] px-3.5 text-[13px] font-medium text-[#0b0d14] hover:bg-[#dce0ea] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                        >
                          View live
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1a1e28] border border-white/[0.08] px-3.5 text-[13px] font-medium text-[#eef0f5] hover:bg-[#232836] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                        >
                          <GitBranch className="h-3.5 w-3.5 text-[#a3a9b8]" strokeWidth={1.5} />
                          Source code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                Technical skills
              </h2>
              <p className="mt-2 text-[15px] text-[#a3a9b8]">
                Languages, frameworks, databases, and engineering tooling used in production.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => {
                const Icon = SKILL_ICONS[group.id] ?? Code2;
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#8b93a7]" strokeWidth={1.5} />
                      <h3 className="text-[15px] font-medium text-[#eef0f5]">{group.title}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[#1a1e28] px-2.5 py-1 text-[13px] text-[#a3a9b8]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Development Approach */}
            <div className="mt-16">
              <h3 className="text-[20px] font-medium text-[#eef0f5]">Development approach</h3>
              <div className="mt-6 grid gap-4 md:grid-cols-5">
                {APPROACH_ITEMS.map((item) => (
                  <div
                    key={item.index}
                    className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-5"
                  >
                    <span className="font-mono text-[12px] text-[#38bdf8] tabular-nums">
                      {item.index}
                    </span>
                    <p className="mt-2 text-[14px] font-medium text-[#eef0f5]">{item.title}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#a3a9b8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                  Education
                </h2>
                <div className="mt-8 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.index}
                      className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-[16px] font-medium text-[#eef0f5]">
                          {edu.institution}
                        </h3>
                        <span className="font-mono text-[12px] text-[#8b93a7] tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] text-[#a3a9b8]">{edu.degree}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[12px] text-[#8b93a7] tabular-nums">
                        <span className="text-[#eef0f5]">{edu.detail}</span>
                        {edu.location && <span>{edu.location}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                  Training & certifications
                </h2>
                <div className="mt-8 space-y-4">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.index}
                      className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[15px] font-medium text-[#eef0f5]">{cert.title}</h3>
                        <span className="font-mono text-[12px] text-[#38bdf8] tabular-nums">
                          {cert.index}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-4 text-[13px] text-[#a3a9b8]">
                        <span>{cert.issuer}</span>
                        <span className="font-mono text-[12px] text-[#8b93a7] tabular-nums">
                          {cert.period}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6 md:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.015em] text-[#eef0f5]">
                    Get in touch
                  </h2>
                  <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-[#a3a9b8]">
                    Available for frontend and full-stack engineering roles. Reach out directly by email or phone, or download the PDF resume.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#eef0f5] px-5 text-[14px] font-medium text-[#0b0d14] hover:bg-[#dce0ea] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      Send email
                    </a>
                    <a
                      href={PROFILE.resumePdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1a1e28] border border-white/[0.08] px-5 text-[14px] font-medium text-[#eef0f5] hover:bg-[#232836] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <Download className="h-4 w-4 text-[#a3a9b8]" strokeWidth={1.5} />
                      Download resume
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="rounded-xl border border-white/[0.08] bg-[#07080d] p-4 hover:bg-[#1a1e28] transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <div className="flex items-center gap-2 text-[13px] text-[#8b93a7]">
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      Email
                    </div>
                    <p className="mt-2 break-all text-[13px] font-medium text-[#eef0f5]">
                      {PROFILE.email}
                    </p>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="rounded-xl border border-white/[0.08] bg-[#07080d] p-4 hover:bg-[#1a1e28] transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <div className="flex items-center gap-2 text-[13px] text-[#8b93a7]">
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                      Phone
                    </div>
                    <p className="mt-2 font-mono text-[14px] font-medium text-[#eef0f5] tabular-nums">
                      {PROFILE.phone}
                    </p>
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/[0.08] bg-[#07080d] p-4 hover:bg-[#1a1e28] transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <div className="flex items-center gap-2 text-[13px] text-[#8b93a7]">
                      <Briefcase className="h-4 w-4" strokeWidth={1.5} />
                      LinkedIn
                    </div>
                    <p className="mt-2 truncate text-[14px] font-medium text-[#eef0f5]">
                      {PROFILE.linkedinHandle}
                    </p>
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/[0.08] bg-[#07080d] p-4 hover:bg-[#1a1e28] transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <div className="flex items-center gap-2 text-[13px] text-[#8b93a7]">
                      <GitBranch className="h-4 w-4" strokeWidth={1.5} />
                      GitHub
                    </div>
                    <p className="mt-2 truncate text-[14px] font-medium text-[#eef0f5]">
                      {PROFILE.githubHandle}
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 text-[13px] text-[#8b93a7] sm:flex-row sm:items-center sm:justify-between">
          <span>{PROFILE.name} · Frontend & Full-Stack Developer</span>
          <span>
            Designed with{' '}
            <a
              href="https://heydamir.design/unslop"
              target="_blank"
              rel="noreferrer"
              className="text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
            >
              unslop by @heydamir
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
