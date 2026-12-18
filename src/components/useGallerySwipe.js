import {useRef} from "react";

// Horizontal gestures only: vertical touch scrolling remains native.
export function useGallerySwipe(onStep, animated=true){
 const gesture=useRef(null),suppressClick=useRef(0),wheel=useRef({sum:0,last:0,lock:0});
 function clear(el){el.style.removeProperty("--swipe-shift");el.removeAttribute("data-swiping")}
 function onPointerDown(e){
  if(!e.isPrimary||e.button!==0)return;
  gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),locked:false};
 }
 function onPointerMove(e){
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.locked&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)*1.2){gesture.current=null;return;}
  if(!g.locked&&Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.15){
   g.locked=true;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.dataset.swiping="true";
  }
  if(g.locked&&animated)e.currentTarget.style.setProperty("--swipe-shift",Math.max(-100,Math.min(100,dx*.36))+"px");
 }
 function onPointerUp(e){
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y,elapsed=performance.now()-g.start;
  clear(e.currentTarget);gesture.current=null;
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  if(Math.abs(dx)>Math.abs(dy)*1.15&&(Math.abs(dx)>45||(elapsed<300&&Math.abs(dx)>24))){
   suppressClick.current=performance.now()+400;onStep(dx<0?1:-1);
  }else if(g.locked)suppressClick.current=performance.now()+400;
 }
 function onPointerCancel(e){gesture.current=null;clear(e.currentTarget)}
 function onClickCapture(e){if(performance.now()<suppressClick.current){e.preventDefault();e.stopPropagation();suppressClick.current=0;}}
 function onWheel(e){
  const x=e.shiftKey?e.deltaY:e.deltaX,y=e.shiftKey?0:e.deltaY;
  if(Math.abs(x)<Math.abs(y)*1.2||Math.abs(x)<1)return;
  const t=performance.now(),w=wheel.current;
  if(t<w.lock)return;
  if(t-w.last>200||Math.sign(x)!==Math.sign(w.sum))w.sum=0;
  w.last=t;w.sum+=x*(e.deltaMode===1?16:1);
  if(Math.abs(w.sum)>45){onStep(w.sum>0?1:-1);w.sum=0;w.lock=t+480;}
 }
 function onKeyDown(e){
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();onStep(e.key==="ArrowRight"?1:-1);}
 }
 return {onPointerDown,onPointerMove,onPointerUp,onPointerCancel,onLostPointerCapture:e=>{if(e.target===e.currentTarget)onPointerCancel(e)},onClickCapture,onWheel,onKeyDown,onDragStart:e=>e.preventDefault()};
}
