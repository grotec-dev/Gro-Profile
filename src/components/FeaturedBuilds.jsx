import { SectionHeader, Btn } from "./shared";
import { FEATURED_PROJECTS } from "../siteData";

export function ProjectCard({ t, project }) {
  return (
    <article
      className="project-card"
      style={{
        background: t.bg,
        border: `1px solid ${t.border}`,
        display: "flex",
        flexDirection: "column",
        minHeight: "100%",
        overflow: "hidden", borderRadius: "1.25rem", boxShadow: "0 1rem 2.5rem rgba(16,20,24,0.07)",
      }}
    >
      {project.image && (
        <figure style={{ margin: 0, background: t.bgRaised, borderBottom: `1px solid ${t.border}`, padding: "0.9rem 0.9rem 0.75rem" }}>
          <img
            src={project.image}
            alt={project.imageAlt}
            width="1200"
            height="675"
            loading="lazy"
            decoding="async"
            style={{ display: "block", width: "100%", aspectRatio: "16 / 9", maxHeight: "16.25rem", objectFit: "cover", objectPosition: "center", borderRadius: "0.75rem", border: `1px solid ${t.border}`, boxShadow: "0 0.75rem 1.75rem rgba(16,20,24,0.10)" }}
          />
          <figcaption
            style={{
              color: t.textDim,
              fontFamily: "'Inter',sans-serif",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              padding: "0.8rem 0.15rem 0",
            }}
          >
            {project.imageCaption}
          </figcaption>
        </figure>
      )}
      <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem", flex: 1 }}>
        <div>
          <p style={{ color: t.purpleText, fontFamily: "'Inter',sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 0.75rem" }}>{project.label}</p>
          <h3 style={{ fontFamily: "'Inter',sans-serif", fontSize: "1.75rem", color: t.text, margin: 0 }}>{project.title}</h3>
          <p style={{ color: t.textDim, fontFamily: "'Inter',sans-serif", fontSize: "0.875rem", margin: "0.35rem 0 0" }}>{project.year}</p>
        </div>
        <p style={{ color: t.textSub, fontFamily: "'Inter',sans-serif", lineHeight: 1.7, margin: 0 }}>{project.summary}</p>
        <ul style={{ color: t.textSub, fontFamily: "'Inter',sans-serif", lineHeight: 1.6, margin: 0, paddingLeft: "1.15rem" }}>
          {project.proof.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {project.note && <p style={{ color: t.textDim, fontFamily: "'Inter',sans-serif", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>{project.note}</p>}
        {project.href && <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}><Btn t={t} href={project.href} small>{project.action}</Btn></div>}
      </div>
    </article>
  );
}

export default function FeaturedBuilds({ t, setPage }) {
  return (
    <section id="work-preview" style={{ background: t.bgRaised, borderTop: `1px solid ${t.border}`, padding: "var(--fluid-section) 0" }}>
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 clamp(1.25rem,4vw,2.5rem)" }}>
        <SectionHeader t={t} label="Recent work" title="Four featured systems, shown with honest status." subtitle="Our strongest current proof first. Live demos use fake data, open source limits are stated plainly, and the full project list is on the Portfolio page." />
        <div className="project-grid">{FEATURED_PROJECTS.map((project) => <ProjectCard key={project.id} t={t} project={project} />)}</div>
        <div style={{ marginTop: "2rem" }}><Btn t={t} onClick={() => setPage("portfolio")}>See all projects</Btn></div>
      </div>
    </section>
  );
}
