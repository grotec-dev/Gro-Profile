import { SectionHeader, Btn } from "./shared";
import { SERVICES, whatsappFor } from "../siteData";
export function ServiceCard({ t, service }) {
  return <article style={{background:t.bgRaised,border:`1px solid ${t.border}`,padding:"2rem",display:"flex",flexDirection:"column",gap:"1rem",minHeight:"100%"}}>
    <h3 style={{fontFamily:"'Inter',sans-serif",fontSize:"1.5rem",color:t.text,margin:0}}>{service.title}</h3>
    <p style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.7,margin:0}}>{service.summary}</p>
    <p style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.65,margin:0}}><strong style={{color:t.text}}>For:</strong> {service.audience}</p>
    <ul style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.6,margin:0,paddingLeft:"1.15rem"}}>{service.includes.map(item=><li key={item}>{item}</li>)}</ul>
    <p style={{color:t.textDim,fontFamily:"'Inter',sans-serif",lineHeight:1.65,margin:0}}><strong style={{color:t.text}}>First step:</strong> {service.firstStep}</p>
    <div style={{marginTop:"auto",paddingTop:"0.5rem"}}><Btn t={t} href={whatsappFor(service.title.toLowerCase())} small>Discuss on WhatsApp</Btn></div>
  </article>;
}
export function ServicesPreview({ t, setPage }) {
  return <section id="services-preview" style={{background:t.bgRaised,borderTop:`1px solid ${t.border}`,padding:"var(--fluid-section) 0"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)"}}>
      <SectionHeader t={t} label="Services" title="Four clear ways we can help." subtitle="Customers buy outcomes, not a long list of technologies. Start with the problem slowing your organisation down." />
      <div className="project-grid">{SERVICES.map(service=><ServiceCard key={service.id} t={t} service={service} />)}</div>
      <div style={{marginTop:"2rem"}}><Btn t={t} onClick={() => setPage("services")}>Explore services</Btn></div>
    </div></section>;
}
export default function ServicesPage({ t }) {
  return <main id="main-content" style={{background:t.bg,padding:"clamp(6rem,12vw,9rem) 0 var(--fluid-section)"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)"}}>
      <SectionHeader t={t} label="Services" title="Websites and software built around real work." subtitle="Tell us the outcome you need. We will scope the smallest useful build, explain the trade-offs, and support it after launch." />
      <div className="project-grid">{SERVICES.map(service=><ServiceCard key={service.id} t={t} service={service} />)}</div>
      <section aria-labelledby="process-title" style={{marginTop:"4rem",borderTop:`1px solid ${t.border}`,paddingTop:"3rem"}}>
        <h2 id="process-title" style={{fontFamily:"'Inter',sans-serif",fontSize:"var(--fluid-h2)",color:t.text,margin:"0 0 1.5rem"}}>How we work</h2>
        <div className="project-grid">{[["Discover","Understand users, records, money flow and constraints."],["Design","Agree screens, scope and success measures before building."],["Build","Build in reviewable steps with testing along the way."],["Launch and support","Train users, fix issues and improve from real feedback."]].map(([title,text])=><article key={title} style={{border:`1px solid ${t.border}`,padding:"1.5rem",background:t.bgRaised}}><h3 style={{fontFamily:"'Inter',sans-serif",color:t.text,margin:"0 0 0.75rem"}}>{title}</h3><p style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.65,margin:0}}>{text}</p></article>)}</div>
      </section>
    </div></main>;
}
