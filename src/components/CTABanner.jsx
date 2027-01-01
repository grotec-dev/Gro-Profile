import { SectionHeader, Btn } from "./shared";
import logoLight from "../assets/grotec-logo-light.png";
import { CONTACT, SERVICES, PROJECTS } from "../siteData";

export function CTABanner({ t }) {
  return <section id="contact" style={{background:t.bg,borderTop:`1px solid ${t.border}`,padding:"var(--fluid-section) 0"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)"}}>
      <SectionHeader t={t} label="Start a project" title="Tell us what is slowing your organisation down." subtitle="Send a short WhatsApp message with your organisation, the problem, and what you want customers or staff to do better. Email is available if you prefer documents." />
      <div style={{display:"flex",gap:"0.75rem",flexWrap:"wrap",alignItems:"center"}}>
        <Btn t={t} primary href={CONTACT.whatsappUrl}>Chat on WhatsApp: {CONTACT.whatsappDisplay}</Btn>
        <Btn t={t} href={`mailto:${CONTACT.email}`}>Email {CONTACT.email}</Btn>
      </div>
    </div></section>;
}

function FooterLink({ t, label, href, onClick }) {
  const external = href.startsWith("http");
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} onClick={onClick} style={{color:t.textSub,textDecoration:"none",fontFamily:"'Inter',sans-serif",fontSize:"0.9375rem",lineHeight:1.6}}>{label}</a>;
}

export function Footer({ t, setPage }) {
  const heading = {fontSize:"0.75rem",fontWeight:700,color:t.text,fontFamily:"'Sora',sans-serif",textTransform:"uppercase",letterSpacing:"0.14em",margin:0};
  const col = {display:"flex",flexDirection:"column",gap:"0.75rem"};
  const go = (page) => (event) => { event.preventDefault(); setPage(page); };
  return <footer role="contentinfo" style={{background:t.bgRaised,borderTop:`1px solid ${t.border}`}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"clamp(4rem,8vw,6rem) clamp(1.25rem,4vw,2.5rem) 3rem"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(15rem,100%),1fr))",gap:"3rem"}}>
        <div style={col}>
          <a href="#home" onClick={go("home")} aria-label="GroTec home"><img src={logoLight} alt="GroTec, Grow Build Together" loading="lazy" width="968" height="258" style={{height:"2rem",width:"auto",maxWidth:"10rem",objectFit:"contain",display:"block"}} /></a>
          <p style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.7,margin:0}}>Founded in 2026. Websites, business systems and school software from Enugu, Nigeria.</p>
          <FooterLink t={t} label={`WhatsApp ${CONTACT.whatsappDisplay}`} href={CONTACT.whatsappUrl} />
          <FooterLink t={t} label={CONTACT.email} href={`mailto:${CONTACT.email}`} />
        </div>
        <nav style={col} aria-label="Footer services"><h2 style={heading}>Services</h2>{SERVICES.map(s=><FooterLink t={t} key={s.id} label={s.title} href="#services" onClick={go("services")} />)}</nav>
        <nav style={col} aria-label="Footer work"><h2 style={heading}>Work</h2>{PROJECTS.slice(0,4).map(p=><FooterLink t={t} key={p.id} label={p.title} href="#portfolio" onClick={go("portfolio")} />)}</nav>
        <nav style={col} aria-label="Footer social links"><h2 style={heading}>Follow GroTec</h2>
          <FooterLink t={t} label="Instagram @grotec.dev" href={CONTACT.instagram} />
          <FooterLink t={t} label="X @Grotecdev" href={CONTACT.x} />
          <FooterLink t={t} label="GitHub grotec-dev" href={CONTACT.github} />
          <FooterLink t={t} label="LinkedIn GroTec" href={CONTACT.linkedin} />
          <FooterLink t={t} label="About GroTec" href="#about" onClick={go("about")} />
          <FooterLink t={t} label="Privacy" href="#privacy" onClick={go("privacy")} />
        </nav>
      </div>
      <div style={{borderTop:`1px solid ${t.border}`,marginTop:"3rem",paddingTop:"2rem",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"1rem",color:t.textSub,fontFamily:"'Inter',sans-serif",fontSize:"0.875rem"}}>
        <span>© 2027 GroTec. All rights reserved.</span><span>Enugu, Nigeria · Meetings by appointment</span>
      </div>
    </div></footer>;
}
