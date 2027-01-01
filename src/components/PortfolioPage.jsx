import { SectionHeader } from "./shared";
import { ProjectCard } from "./FeaturedBuilds";
import { PROJECTS } from "../siteData";
export default function PortfolioPage({ t }) {
  return <main id="main-content" style={{background:t.bg,padding:"clamp(6rem,12vw,9rem) 0 var(--fluid-section)"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)"}}>
      <SectionHeader t={t} label="Portfolio" title="Projects that solve real problems." subtitle="All seven projects: recent GroTec and team builds first, then Athenaeum-Ikedi and earlier Axiom Core and TrackSkill engineering work. Demo data is fake, private systems stay private, and production limits are stated plainly." />
      <div className="project-grid">{PROJECTS.map(project=><ProjectCard key={project.id} t={t} project={project} />)}</div>
    </div></main>;
}
