import {useRef,useState} from "react";
import {motion as M} from "motion/react";
import {certificates} from "../certificates";
import {useGallerySwipe} from "./useGallerySwipe";
const filters=["All",...new Set(certificates.map(c=>c.category))];
const original=c=>"/my%20certificates/"+encodeURIComponent(c.file);
const thumb=c=>c.image?original(c):"/certificate-thumbnails/"+(certificates.indexOf(c)+1)+".webp";
export default function Certificates({animated}){
 const [filter,setFilter]=useState("All"),[index,setIndex]=useState(0),[selected,setSelected]=useState(null),[list,setList]=useState(false);
 const dialog=useRef(null);
 const shown=certificates.filter(c=>filter==="All"||c.category===filter),current=shown[index]||shown[0];
 function go(i){setIndex((i+shown.length)%shown.length)}
 const swipe=useGallerySwipe(step=>go(index+step),animated);
 function preview(c){setSelected(c);dialog.current.showModal()}
 function close(){dialog.current.close();setSelected(null)}
 return <div className="archive"><div className="archive-top"><div className="filters" aria-label="Certificate categories">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setIndex(0)}}>{f}</button>)}</div><button className="archive-mode" aria-pressed={list} onClick={()=>setList(!list)}>{list?"3D archive":"View all as list"}</button></div>
 {list?<div className="archive-list">{shown.map(c=><article key={c.file}><button onClick={()=>preview(c)}><img src={thumb(c)} loading="lazy" alt={c.title}/><span><strong>{c.title}</strong><small>{c.issuer}</small></span></button><a href={original(c)} download={c.file}>Download ↓</a></article>)}</div>:<><div className="archive-stage gesture-surface" {...swipe} aria-label="3D certificate archive. Swipe, drag, or use left and right arrow keys." role="region" tabIndex={0}><div className="archive-arc"/>
 {shown.map((c,i)=>{const half=Math.floor(shown.length/2),d=(i-index+half+shown.length)%shown.length-half,abs=Math.abs(d);return <M.button key={c.file} className="archive-card" aria-label={(d===0?"Preview ":"Select ")+c.title} aria-current={d===0?"true":undefined} initial={false} animate={{x:d*168,y:abs*15,z:-abs*120,rotateY:d===0?0:d>0?-48:48,scale:d===0?1.12:Math.max(.48,1-abs*.09),opacity:abs>4?0:d===0?1:Math.max(.34,.9-abs*.13)}} transition={{duration:animated?.65:0,ease:[.22,1,.36,1]}} onClick={()=>d===0?preview(c):go(i)} style={{zIndex:20-abs,pointerEvents:abs>3?"none":"auto"}} tabIndex={abs>3?-1:0}><img src={thumb(c)} alt={c.title} loading={abs>2?"lazy":"eager"}/><span>{c.title}</span></M.button>})}</div>
 <div className="archive-detail"><button className="archive-arrow" aria-label="Previous certificate" disabled={shown.length<2} onClick={()=>go(index-1)}>←</button><M.div key={current.file} initial={animated?{opacity:0,y:10}:false} animate={{opacity:1,y:0}}><p className="project-category">{current.issuer}</p><h3>{current.title}</h3><div className="archive-actions"><button className="button secondary" onClick={()=>preview(current)}>Preview ↗</button><a className="button primary" href={original(current)} download={current.file}>Download ↓</a></div></M.div><button className="archive-arrow" aria-label="Next certificate" disabled={shown.length<2} onClick={()=>go(index+1)}>→</button></div>
 <p className="archive-gesture-hint">Swipe or drag left / right to explore</p><div className="archive-timeline"><input aria-label="Certificate position" type="range" min="0" max={Math.max(0,shown.length-1)} value={index} onChange={e=>go(Number(e.target.value))}/><span aria-live="polite">{index+1} / {shown.length}</span></div></>}
 <dialog ref={dialog} className="certificate-dialog" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)close()}} aria-label={selected?.title||"Certificate preview"}>{selected&&<div className="dialog-inner"><div className="dialog-head"><div><h3>{selected.title}</h3><p>{selected.issuer}</p></div><button className="dialog-close" aria-label="Close certificate preview" onClick={close}>×</button></div><img src={thumb(selected)} alt={selected.title}/><div className="dialog-actions"><a className="button secondary" href={original(selected)} target="_blank" rel="noreferrer">Open original ↗</a><a className="button primary" href={original(selected)} download={selected.file}>Download ↓</a></div></div>}</dialog></div>
}
