import { SectionHeader, Btn } from "./shared";
const channels=[
 {name:"Discord",text:"Project discussion, resources and collaboration.",href:"https://discord.gg/GmjaywcuR",action:"Join Discord"},
 {name:"Telegram",text:"Announcements, opportunities and community updates.",href:"https://t.me/+wheeMpmqZ1RlOTA0",action:"Join Telegram"},
 {name:"WhatsApp group",text:"Local community conversation and direct connections.",href:"https://chat.whatsapp.com/FFOjQjJ650LHaWqCI34WBL",action:"Join WhatsApp group"}];
export default function Community({ t }) {
  return <section id="community" style={{background:t.bg,borderTop:`1px solid ${t.border}`,padding:"var(--fluid-section) 0"}}>
    <div style={{maxWidth:"80rem",margin:"0 auto",padding:"0 clamp(1.25rem,4vw,2.5rem)"}}>
      <SectionHeader t={t} align="split" label="GroTec Community" title="Mentor, learn, build, and share progress." subtitle="A place where builders learn from each other, join challenges, show demos, give feedback and turn skills into real solutions." />
      <div className="project-grid">{channels.map(channel=><article key={channel.name} style={{background:t.bgRaised,border:`1px solid ${t.border}`,padding:"2rem",display:"flex",flexDirection:"column",gap:"1rem"}}>
        <h3 style={{fontFamily:"'Inter',sans-serif",fontSize:"1.35rem",color:t.text,margin:0}}>{channel.name}</h3>
        <p style={{color:t.textSub,fontFamily:"'Inter',sans-serif",lineHeight:1.65,margin:0}}>{channel.text}</p>
        <div style={{marginTop:"auto"}}><Btn t={t} href={channel.href} small>{channel.action}</Btn></div></article>)}</div>
    </div></section>;
}
