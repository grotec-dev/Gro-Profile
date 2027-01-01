import { Btn } from "./shared";
import { CONTACT } from "../siteData";
export default function Hero({ t, setPage }) {
  return <section id="hero" style={{minHeight:"92vh",display:"flex",flexDirection:"column",justifyContent:"center",background:"#101418",padding:"clamp(6rem,12vw,9rem) 0 clamp(3rem,6vw,5rem)"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)",width:"100%"}}>
      <p style={{fontFamily:"'Inter',sans-serif",fontSize:"0.8125rem",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"#B9C0EA",margin:"0 0 1.25rem"}}>Enugu, Nigeria · Building for businesses and schools</p>
      <h1 style={{fontFamily:"'Inter',sans-serif",fontSize:"var(--fluid-h1)",fontWeight:600,lineHeight:1.08,letterSpacing:"-0.02em",color:"#FFFFFF",margin:0,maxWidth:"58rem"}}>We build websites and software that help your organisation get customers, manage work, and earn trust.</h1>
      <p style={{fontFamily:"'Inter',sans-serif",fontSize:"1.0625rem",color:"#C3CAD3",lineHeight:1.7,margin:"1.75rem 0 2.5rem",maxWidth:"40rem"}}>GroTec designs, builds and supports websites, web and mobile apps, and custom business and school systems for Nigerian teams that want less manual work and clearer records.</p>
      <div style={{display:"flex",gap:"0.75rem",flexWrap:"wrap",marginBottom:"3.5rem"}}><Btn t={t} primary href={CONTACT.whatsappUrl}>Chat on WhatsApp</Btn><Btn t={t} dark onClick={() => setPage("portfolio")}>See our work</Btn></div>
      <div className="proof-strip" aria-label="GroTec focus areas">{["Business websites","Custom business systems","School software","Web and mobile apps"].map(item=><div key={item} style={{padding:"1.25rem 1rem",background:"#181C21",color:"#FFFFFF",fontFamily:"'Inter',sans-serif",fontWeight:600}}>{item}</div>)}</div>
      <p style={{color:"#C3CAD3",fontFamily:"'Inter',sans-serif",lineHeight:1.6,marginTop:"1.25rem"}}>Founded in 2026. Based in Enugu, working with clients and community builders across Nigeria. Clear scope before we build, live demos you can test, and support after launch.</p>
    </div></section>;
}
