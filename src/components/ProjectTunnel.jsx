import {useRef,useState,useEffect} from "react";
import {motion as M,useScroll,useMotionValueEvent} from "motion/react";
import {projects} from "../content";
import {useGallerySwipe} from "./useGallerySwipe";
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export default function ProjectTunnel({animated,Visual:visual}){const Visual=visual;
 const runway=useRef(null),[index,setIndex]=useState(0),[flat,setFlat]=useState(()=>window.matchMedia("(max-width: 820px)").matches);
 const {scrollYProgress}=useScroll({target:runway,offset:["start start","end end"]});
 useEffect(()=>{const m=window.matchMedia("(max-width: 820px)");const change=()=>setFlat(m.matches);m.addEventListener("change",change);return()=>m.removeEventListener("change",change)},[]);
 useMotionValueEvent(scrollYProgress,"change",v=>{if(animated&&!flat)setIndex(clamp(Math.round(v*(projects.length-1)),0,projects.length-1))});
 function go(i){i=clamp(i,0,projects.length-1);setIndex(i);if(animated&&!flat){const r=runway.current;window.scrollTo({top:window.scrollY+r.getBoundingClientRect().top+(r.offsetHeight-innerHeight)*i/(projects.length-1),behavior:"smooth"})}}
 const swipe=useGallerySwipe(step=>go(index+step),animated);
 const p=projects[index];
 return <div ref={runway} className={"tunnel-runway "+(!animated||flat?"tunnel-flat":"")}>
 <div className="tunnel-sticky"><div className="tunnel-room" aria-label="Interactive project exhibition">
 <div className="tunnel-floor"/><div className="tunnel-ceiling"/>
 <div className="tunnel-wall left">{projects.map((x,i)=><div key={x.title} style={{"--wall-i":i}}><Visual index={i}/></div>)}</div>
 <div className="tunnel-wall right">{projects.slice().reverse().map((x,i)=><div key={x.title} style={{"--wall-i":i}}><Visual index={projects.length-1-i}/></div>)}</div>
 <div className="tunnel-stage gesture-surface" {...swipe} tabIndex={0} role="region" aria-label="Project gallery. Swipe, drag, or use left and right arrow keys.">{projects.map((x,i)=>{const d=i-index;return <M.button key={x.title} className="tunnel-panel" aria-label={"Select "+x.title} aria-current={d===0?"true":undefined} onClick={()=>go(i)} initial={false} animate={{x:d*270,z:-Math.abs(d)*250,rotateY:d===0?0:d>0?-34:34,scale:d===0?1:.84,opacity:Math.abs(d)>2?0:d===0?1:.48}} transition={{duration:animated?.85:0,type:"tween",ease:[.22,1,.36,1]}} style={{zIndex:10-Math.abs(d),pointerEvents:Math.abs(d)>1?"none":"auto"}} tabIndex={Math.abs(d)>1?-1:0}><Visual index={i}/><div className="tunnel-panel-name">{x.title}</div></M.button>})}</div>
 <div className="tunnel-caption"><M.div key={p.title} initial={animated?{opacity:0,y:15}:false} animate={{opacity:1,y:0}} transition={{duration:.38}}><p className="project-category">{p.category}</p><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div></M.div><div className="tunnel-controls"><span className="gesture-hint">Swipe / drag</span><button onClick={()=>go(index-1)} disabled={index===0} aria-label="Previous project">←</button><span aria-live="polite">{index+1} / {projects.length}</span><button onClick={()=>go(index+1)} disabled={index===projects.length-1} aria-label="Next project">→</button></div></div>
 </div><div className="tunnel-index">{projects.map((x,i)=><button key={x.title} onClick={()=>go(i)} aria-pressed={index===i}><span>{x.number}</span>{x.title}</button>)}</div></div></div>
}
