import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion as M, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform, useMotionValue } from "motion/react";
import emailjs from "@emailjs/browser";
import { navLinks, skills } from "./content";
import Certificates from "./components/Certificates";
import ProjectTunnel from "./components/ProjectTunnel";
import "./App.css";

const Universe = lazy(() => import("./components/UniverseScene"));
const email = "bandiajaykumar551@gmail.com";
const github = "https://github.com/ajaykumar-bandi";
const linkedin = "https://www.linkedin.com/in/ajay-kumar-bandi-3b1255379/";
const resume = "/my%20certificates/Ajay_Kumar_Bandi_Resume.pdf";
const sections = navLinks.map(x=>x.href.slice(1));
const ease = [0.22,1,0.36,1];
class SceneBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?null:this.props.children;}
}
function Reveal({children, className="", animated, delay=0}) {
  return <M.div className={className} initial={animated?{opacity:.35,y:48}:false} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:animated?.8:0,delay:animated?delay:0,ease}}>{children}</M.div>;
}
function Heading({eyebrow,title,description,animated}) {
 return <Reveal animated={animated} className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description&&<p>{description}</p>}</Reveal>;
}
function Tilt({children,className="",animated}) {
 const ref=useRef(null);
 const move=e=>{if(!animated||e.pointerType!=="mouse")return;const el=ref.current;const r=el.getBoundingClientRect();el.style.setProperty("--rx",(5-(e.clientY-r.top)/r.height*10)+"deg");el.style.setProperty("--ry",(-7+(e.clientX-r.left)/r.width*14)+"deg");el.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");el.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");};
 const leave=()=>{ref.current?.style.setProperty("--rx","0deg");ref.current?.style.setProperty("--ry","0deg");};
 return <article ref={ref} className={"tilt "+className} onPointerMove={move} onPointerLeave={leave}>{children}</article>;
}
function ProjectVisual({index}) {
 const labels=["AI learning dashboard","Crop health scan","Expense visualization","Scheme discovery"];
 return <div className={"project-visual pv-"+index} aria-label={labels[index]+" — concept illustration"} role="img">
   <div className="visual-grid"/><div className="visual-halo"/>
   <div className="app-window">
     <div className="window-bar"><i/><i/><i/><span>{labels[index]}</span></div>
     <div className="window-content">
       {index===0?<><div className="app-side"><i/><i/><i/><i/></div><div className="app-main"><div className="fake-heading">Learn. Build. Grow.</div><div className="code-panel"><span>def learn():</span><br/>  explore_ideas()<br/>  return progress</div><div className="chat-chip">AI tutor</div></div></>:
        index===1?<div className="scan"><div className="leaf"/><div className="scan-corners"/><i className="scanner"/><span>Crop analysis</span></div>:
        index===2?<div className="chart-ui"><div className="fake-heading">Spending overview</div><div className="bars">{[42,67,51,87,62,95,76].map((h,i)=><i key={i} style={{"--bar":h+"%","--i":i}}/>)}</div><div className="chart-line"/></div>:
        <div className="scheme-ui"><div className="fake-heading">Find the right scheme</div><div className="search-demo">Search by category</div>{["Education","Healthcare","Support"].map(t=><div className="result-demo" key={t}>{t}<span>↗</span></div>)}</div>}
     </div>
   </div><small>Concept illustration</small>
 </div>;
}
function ProfileStage({animated}){
 const x=useMotionValue(0),y=useMotionValue(0);
 const rx=useSpring(y,{stiffness:125,damping:22}),ry=useSpring(x,{stiffness:125,damping:22});
 function move(e){if(!animated||e.pointerType!=="mouse")return;const b=e.currentTarget.getBoundingClientRect();x.set(((e.clientX-b.left)/b.width-.5)*18);y.set((.5-(e.clientY-b.top)/b.height)*14)}
 function reset(){x.set(0);y.set(0)}
 return <div className="profile-stage" onPointerMove={move} onPointerLeave={reset}><div className="profile-light" aria-hidden="true"/><div className="profile-ring ring-one" aria-hidden="true"/><div className="profile-ring ring-two" aria-hidden="true"/><div className="profile-ring ring-three" aria-hidden="true"/><M.div className="profile-enter" initial={animated?{opacity:0,y:65,scale:.88}:false} animate={{opacity:1,y:0,scale:1}} transition={{duration:animated?1.3:0,ease}}><M.div className="profile-panel" style={animated?{rotateX:rx,rotateY:ry}:undefined}><div className="profile-image-frame"><img src="/profile.jpg" alt="Ajay Kumar" fetchPriority="high"/><i aria-hidden="true"/></div><div className="profile-panel-label"><span>AJAY KUMAR</span><span>AI / ML</span></div></M.div></M.div></div>
}
function AboutStory({animated}){
 const target=useRef(null);
 const {scrollYProgress}=useScroll({target,offset:["start end","end start"]});
 const shift=useTransform(scrollYProgress,[0,1],[-40,40]);
 const scale=useTransform(scrollYProgress,[0,1],[1.22,1]);
 return <div ref={target} className="story-experience"><div className="story-portrait"><M.img src="/profile.jpg" alt="Ajay Kumar" style={animated?{y:shift,scale}:undefined}/><div className="story-photo-caption">B.Tech · Artificial Intelligence &amp; Machine Learning</div></div><div className="story-chapters"><M.div className="story-progress" style={{scaleY:animated?scrollYProgress:1}}/><Reveal animated={animated} className="story-chapter"><small>Education</small><h3>Malla Reddy University</h3><p>I am a B.Tech student specializing in Artificial Intelligence and Machine Learning.</p></Reveal><Reveal animated={animated} className="story-chapter"><small>Curiosity</small><h3>Software meets intelligence.</h3><p>I have an interest in software development, frontend development, programming, and AI-powered applications.</p></Reveal><Reveal animated={animated} className="story-chapter"><small>Exploration</small><h3>Ideas into practical projects.</h3><p>I enjoy learning new technologies, working with teams, participating in hackathons, and transforming ideas into practical projects.</p><a className="inline-link" href={resume} target="_blank" rel="noreferrer">Read my resume ↗</a></Reveal></div></div>
}
function App(){
 const preferred=useReducedMotion();
 const [override,setOverride]=useState(null);
 const animated=override??!preferred;
 const [hidden,setHidden]=useState(document.hidden);
 const [small,setSmall]=useState(()=>window.matchMedia("(max-width:720px)").matches);
 const [active,setActive]=useState("home");
 const [menu,setMenu]=useState(false);
 const [category,setCategory]=useState("All");
 const [sending,setSending]=useState(false);
 const [status,setStatus]=useState(null);
 const form=useRef(null);
 const travel=useRef({progress:0,section:0,x:0,y:0});
 const {scrollYProgress,scrollY}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:150,damping:28});
 const heroShift=useTransform(scrollY,[0,650],[0,95]);
 const heroOpacity=useTransform(scrollY,[0,650],[1,.2]);
 useEffect(()=>{const mq=window.matchMedia("(max-width:720px)");const change=()=>setSmall(mq.matches);mq.addEventListener("change",change);return()=>mq.removeEventListener("change",change);},[]);
 useEffect(()=>{const prev=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior=animated?"smooth":"auto";return()=>{document.documentElement.style.scrollBehavior=prev;};},[animated]);
 const categories=["All",...new Set(skills.map(s=>s.category))];
 const shownSkills=skills.filter(s=>category==="All"||s.category===category);
 useEffect(()=>{
   let raf=0;const update=()=>{raf=0;let next="home";for(const id of sections){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.42)next=id;}if(scrollYProgress.get()>.995)next="contact";setActive(next);travel.current.progress=scrollYProgress.get();travel.current.section=sections.indexOf(next);};
   const schedule=()=>{if(!raf)raf=requestAnimationFrame(update);};
   const point=e=>{travel.current.x=e.clientX/innerWidth*2-1;travel.current.y=1-e.clientY/innerHeight*2;};
   const visibility=()=>setHidden(document.hidden);
   const escape=e=>{if(e.key==="Escape")setMenu(false);};
   const off=scrollYProgress.on("change",schedule);
   window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);window.addEventListener("pointermove",point,{passive:true});document.addEventListener("visibilitychange",visibility);window.addEventListener("keydown",escape);update();
   return()=>{off();cancelAnimationFrame(raf);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);window.removeEventListener("pointermove",point);document.removeEventListener("visibilitychange",visibility);window.removeEventListener("keydown",escape);};
 },[scrollYProgress]);
 async function sendEmail(e){
   e.preventDefault();if(sending)return;setSending(true);setStatus(null);
   try {await emailjs.sendForm("service_og9nzwn","template_rouv0vi",form.current,{publicKey:"i9A7C6Xq5xNtkLZOv"});form.current.reset();setStatus({ok:true,text:"Message sent successfully! Thank you for contacting me."});}
   catch(error){console.error("EmailJS Error:",error);setStatus({ok:false,text:"Message could not be sent. Please try again."});}finally{setSending(false);}
 }
 return <MotionConfig reducedMotion={animated?"never":"always"}><div className={"site "+(!animated?"motion-off":"")} data-section={active} data-design="cinematic-spectrum-v4">
   <a className="skip" href="#main">Skip to content</a>
   <div className="film-grain" aria-hidden="true"/><div className="world" aria-hidden="true"><div className="world-fallback"/>{animated&&!hidden&&!small&&<SceneBoundary><Suspense fallback={null}><Universe travel={travel}/></Suspense></SceneBoundary>}</div>
   <header className="header"><nav className="navigation" aria-label="Main navigation">
    <a className="brand" href="#home" onClick={()=>setMenu(false)}><span className="brand-icon">AK</span><span>AJAY KUMAR</span></a>
    <div className="nav-links">{navLinks.map(l=><a key={l.href} href={l.href} aria-current={active===l.href.slice(1)?"location":undefined}>{l.name}{active===l.href.slice(1)&&<M.span className="nav-pill" layoutId="nav-pill" transition={{type:"spring",stiffness:300,damping:34}}/>}</a>)}</div>
    <button className="motion-button" type="button" onClick={()=>setOverride(!animated)} aria-pressed={animated}><i className={animated?"on":""}/><span>{animated?"Motion on":"Motion off"}</span></button>
    <button className="menu" type="button" onClick={()=>setMenu(v=>!v)} aria-expanded={menu} aria-label={menu?"Close menu":"Open menu"}>{menu?"×":"☰"}</button>
   </nav>{menu&&<div className="mobile-nav">{navLinks.map(l=><a key={l.href} href={l.href} onClick={()=>setMenu(false)}>{l.name}<span>↗</span></a>)}</div>}
   <M.div className="progress" style={{scaleX:animated?progress:scrollYProgress}}/></header>
   <aside className="rail" aria-label="Section navigation">{navLinks.map(l=><a key={l.href} href={l.href} aria-label={l.name} aria-current={active===l.href.slice(1)?"location":undefined}><span>{l.name}</span><i/></a>)}</aside>
   <main id="main">
    <section id="home" className="hero shell hero-feature">
      <div className="cover-top"><M.p className="cover-kicker" initial={animated?{opacity:0,y:12}:false} animate={{opacity:1,y:0}} transition={{duration:.65}}>AI &amp; ML STUDENT <span> / </span> DEVELOPER</M.p><M.h1 aria-label="Ajay Kumar" className="cover-title" initial={animated?{y:50,opacity:0}:false} animate={{y:0,opacity:1}} transition={{duration:animated?1.05:0,ease}}>AJAY <span>KUMAR<span className="cover-dot">.</span></span></M.h1></div>
      <div className="cover-stage">
        <M.div className="cover-copy" style={animated?{y:heroShift,opacity:heroOpacity}:undefined}><p className="hero-lead">Building intelligent experiences.</p><p className="body-copy">I am a B.Tech student specializing in Artificial Intelligence and Machine Learning. I enjoy building creative web applications, exploring AI technologies, and developing useful digital solutions.</p><div className="social-row"><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></M.div>
        <ProfileStage animated={animated}/>
        <M.div className="cover-actions" initial={animated?{opacity:0,x:24}:false} animate={{opacity:1,x:0}} transition={{duration:.75,delay:animated?.6:0}}><a className="button primary" href="#projects">Explore my work <span>↗</span></a><a className="button secondary" href={resume} target="_blank" rel="noreferrer">View resume <span>↗</span></a><a className="cover-scroll" href="#about">Scroll to explore ↓</a></M.div>
      </div>
    </section>
    <section id="about" className="section shell">
      <Heading eyebrow="About me" title={<>Driven by <em>curiosity.</em></>} animated={animated}/>
      <AboutStory animated={animated}/>
    </section>
    <section id="skills" className="section shell">
      <Heading eyebrow="Technical skills" title={<>My <em>toolkit.</em></>} description="Languages, tools and technologies I work with." animated={animated}/>
      <div className="skill-layout"><Reveal animated={animated} className="skill-visual"><div className="constellation"><div className="constellation-core">AI / ML</div>{skills.map((s,i)=><button key={s.name} style={{"--theta":(i*30)+"deg","--inverse":(-i*30)+"deg","--orbit":i%2?1:.73}} aria-label={"Explore "+s.name} aria-pressed={category===s.category} onClick={()=>setCategory(category===s.category?"All":s.category)}><span>{s.symbol}</span><small>{s.name}</small></button>)}</div><div className="skill-summary"><strong>{skills.length}</strong><span>Technologies · select a node</span></div></Reveal><div className="skill-list"><div className="filters" aria-label="Skill categories">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="skills-grid">{shownSkills.map((s,i)=><M.div key={s.name} layout={animated} initial={animated?{opacity:.3,scale:.85}:false} animate={{opacity:1,scale:1}} transition={{duration:animated?.42:0,delay:animated?Math.min(i,5)*.035:0}}><Tilt animated={animated} className="skill-card"><span className="skill-mark">{s.symbol}</span><div><h3>{s.name}</h3><small>{s.category}</small></div></Tilt></M.div>)}</div></div></div>
    </section>
    <section id="projects" className="section shell">
      <Heading eyebrow="Selected projects" title={<>From ideas <em>to reality.</em></>} description="Scroll, swipe or drag through the exhibition." animated={animated}/>
      <ProjectTunnel animated={animated} Visual={ProjectVisual}/>
      <a className="inline-link" href={github} target="_blank" rel="noreferrer">Explore my GitHub ↗</a>
    </section>
    <section id="certificates" className="section shell">
      <Heading eyebrow="Certificates & recognition" title={<>Always <em>learning.</em></>} description="Swipe or drag through the archive, then open the original." animated={animated}/>
      <Certificates animated={animated}/>
    </section>
    <section id="contact" className="section shell">
      <Heading eyebrow="Get in touch" title={<>Let's build <em>something.</em></>} description="Have a project idea, collaboration, or internship opportunity? Let's connect." animated={animated}/>
      <div className="signal-field" aria-hidden="true"><i/><i/><i/><i/></div><div className="contact-grid"><Reveal animated={animated} className="contact-links">{[["Email",email,"mailto:"+email],["GitHub","Explore my repositories",github],["LinkedIn","Connect professionally",linkedin]].map(([label,value,url])=><a key={label} href={url} target={url.startsWith("https")?"_blank":undefined} rel="noreferrer"><span><small>{label}</small><strong>{value}</strong></span><b>↗</b></a>)}</Reveal><Reveal animated={animated} delay={.12}><form className="contact-form" onSubmit={sendEmail} ref={form}><h3>Send a message</h3><label htmlFor="name">Your name</label><input id="name" name="name" required autoComplete="name" placeholder="Name"/><label htmlFor="email">Your email</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com"/><label htmlFor="message">Your message</label><textarea id="message" name="message" rows="5" required placeholder="Tell me about your idea"/><button className="button primary" disabled={sending}>{sending?"Sending…":"Send message"} <span>↗</span></button>{status&&<p role="status" className={status.ok?"success":"error"}>{status.text}</p>}</form></Reveal></div>
    </section>
   </main>
   <footer className="shell footer"><a className="brand" href="#home"><span className="brand-icon">AK</span> AJAY KUMAR</a><p>© {new Date().getFullYear()} Ajay Kumar. All rights reserved.</p><a href="#home">Back to top ↑</a></footer>
 </div></MotionConfig>;
}
export default App;
