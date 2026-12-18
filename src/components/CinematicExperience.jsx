import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion as Motion, useScroll, useSpring } from "motion/react";
import "./CinematicExperience.css";
const CinematicSpace=lazy(()=>import("./CinematicSpace"));
const ids=["home","about","skills","projects","certificates","contact"];
const labels=["Home","About","Skills","Projects","Certificates","Contact"];
const cardSelector=".skill-card,.project-card,.certificate-card,.detail-card,.contact-link,.skill,.project,.cert-card";
const revealSelector=".section-heading,.certificate-heading,.about-main,.about-story,.detail-card,.about-aside article,.skill-card,.skill,.project-card,.project,.certificate-card,.cert-card,.contact-message,.contact-link,.contact-form,.site-footer,.footer";
class SceneBoundary extends React.Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?null:this.props.children;}
}
function usePreference(query){
  const [matches,setMatches]=useState(()=>window.matchMedia(query).matches);
  useEffect(()=>{const media=window.matchMedia(query);const change=()=>setMatches(media.matches);media.addEventListener("change",change);return()=>media.removeEventListener("change",change);},[query]);
  return matches;
}
export default function CinematicExperience(){
  const reduced=usePreference("(prefers-reduced-motion: reduce)");
  const small=usePreference("(max-width: 720px)");
  const [enabled,setEnabled]=useState(true);
  const [visible,setVisible]=useState(!document.hidden);
  const [active,setActive]=useState("home");
  const travel=useRef({progress:0,x:0,y:0});
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:160,damping:30});
  const animate=!reduced&&enabled;
  useEffect(()=>{const change=()=>setVisible(!document.hidden);document.addEventListener("visibilitychange",change);return()=>document.removeEventListener("visibilitychange",change);},[]);
  useEffect(()=>{
    const root=document.querySelector(".portfolio,.universe")||document.getElementById("root");
    if(!root)return;
    root.classList.add("cinematic-portfolio");
    root.classList.toggle("cinematic-paused",!animate);
    const cleanups=[];
    const seen=new WeakSet();
    const decorated=new Set();
    const cards=new Set();
    const navLinks=Array.from(root.querySelectorAll('.desktop-nav a[href^="#"],.nav-dock a[href^="#"]'));
    const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
    let frame=0;
    const update=()=>{
      frame=0;
      const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
      travel.current.progress=Math.max(0,Math.min(1,scrollY/max));
      let next=sections[0]?.id||"home";
      sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)next=s.id;});
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-8)next=sections.at(-1)?.id||next;
      setActive(next);
      for(const a of navLinks)a.toggleAttribute("data-cinematic-current",a.getAttribute("href")==="#"+next);
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const onPointer=e=>{travel.current.x=e.clientX/innerWidth*2-1;travel.current.y=1-e.clientY/innerHeight*2;};
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll);
    if(animate)window.addEventListener("pointermove",onPointer,{passive:true});
    update();
    let observer;
    function addCard(el){
      if(cards.has(el))return;cards.add(el);
      el.classList.add("cinematic-tilt");
      if(!animate||!matchMedia("(pointer:fine)").matches)return;
      const move=e=>{
        const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        el.style.setProperty("--tilt-x",((.5-y)*12).toFixed(2)+"deg");
        el.style.setProperty("--tilt-y",((x-.5)*15).toFixed(2)+"deg");
        el.style.setProperty("--light-x",(x*100).toFixed(1)+"%");
        el.style.setProperty("--light-y",(y*100).toFixed(1)+"%");
      };
      const reset=()=>{el.style.removeProperty("--tilt-x");el.style.removeProperty("--tilt-y");};
      el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);
      cleanups.push(()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);reset();el.style.removeProperty("--light-x");el.style.removeProperty("--light-y");});
    }
    function discover(){
      root.querySelectorAll(cardSelector).forEach(addCard);
      if(observer)root.querySelectorAll(revealSelector).forEach(el=>{
        if(!seen.has(el)){seen.add(el);observer.observe(el);}
      });
    }
    if(animate&&"IntersectionObserver" in window){
      observer=new IntersectionObserver(entries=>{
        let i=0;for(const entry of entries){if(!entry.isIntersecting)continue;
          const el=entry.target;
          // Never hide elements before intersection; safe even if JS fails.
          el.style.setProperty("--reveal-delay",Math.min(i++,5)*65+"ms");
          el.classList.add("cinematic-reveal");decorated.add(el);
          observer.unobserve(el);
        }
      },{threshold:.12});
      const heroes=root.querySelectorAll(".hero-intro,.hero-name,.hero-title,.hero h1,.hero-role,.role,.hero-description,.hero-actions,.hero .actions,.hero-socials,.hero .socials");
      heroes.forEach((el,i)=>{el.style.setProperty("--reveal-delay",i*115+"ms");el.classList.add("cinematic-hero-in");decorated.add(el);});
    }
    discover();
    const mutations=new MutationObserver(discover);
    mutations.observe(root,{childList:true,subtree:true});
    return()=>{
      observer?.disconnect();mutations.disconnect();
      window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);window.removeEventListener("pointermove",onPointer);
      if(frame)cancelAnimationFrame(frame);
      cleanups.forEach(fn=>fn());
      decorated.forEach(el=>{el.classList.remove("cinematic-reveal","cinematic-hero-in");el.style.removeProperty("--reveal-delay");});
      cards.forEach(el=>el.classList.remove("cinematic-tilt"));
      navLinks.forEach(el=>el.removeAttribute("data-cinematic-current"));
      root.classList.remove("cinematic-portfolio","cinematic-paused");
    };
  },[animate]);
  return <>
    <div className="cinematic-world" aria-hidden="true">
      <div className="cinematic-nebula"/><div className="cinematic-grid"/>
      {animate&&visible&&!small&&<SceneBoundary><Suspense fallback={null}><CinematicSpace travel={travel}/></Suspense></SceneBoundary>}
    </div>
    <Motion.div className="cinematic-progress" style={{scaleX:animate?progress:scrollYProgress}} aria-hidden="true"/>
    <nav className="cinematic-dock" aria-label="Scroll to portfolio section">{ids.map((id,i)=><a key={id} href={"#"+id} aria-label={labels[i]} aria-current={active===id?"location":undefined} title={labels[i]}><span/><span className="cinematic-dock-name">{labels[i]}</span></a>)}</nav>
    {!reduced&&<button type="button" className="cinematic-switch" aria-pressed={!enabled} onClick={()=>setEnabled(v=>!v)}>{enabled?"Pause effects":"Enable effects"}</button>}
  </>;
}
