import {Canvas,useFrame} from "@react-three/fiber";
import {useMemo,useRef} from "react";
import * as THREE from "three";
const N=3000;
const colors=["#b0a2ff","#f1cb9e","#97e5ff","#f5bd8d","#fae0b5","#d8acf9"];
const seed=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function shapes(){
 const positions=Array.from({length:6},()=>new Float32Array(N*3));
 for(let i=0;i<N;i++){
  const u=(i+.5)/N,a=i*2.399963,y=1-2*u,r=Math.sqrt(1-y*y),t=u*Math.PI*12;
  const sphere=[Math.cos(a)*r*2.45,y*2.45,Math.sin(a)*r*2.45];
  const helix=[Math.cos(t+(i%2)*Math.PI)*1.25,(u-.5)*5.4,Math.sin(t+(i%2)*Math.PI)*1.25];
  const cluster=Math.floor(u*12),angle=cluster*Math.PI/6,rr=.13+seed(i)*.65;
  const network=[Math.cos(angle)*2.1+Math.cos(a)*rr,Math.sin(angle)*2.1+Math.sin(a)*rr,Math.sin(a*2)*rr];
  const tunnel=[Math.cos(a)*(1.8+seed(i)*.7),Math.sin(a)*(1.8+seed(i)*.7),(u-.5)*7];
  const archive=[Math.sin(t/4)*2.8,(seed(i+3)-.5)*3.5,-Math.cos(t/4)*1.8];
  const wave=[(u-.5)*5,Math.sin(t)*1.3+Math.cos(a)*.28,Math.cos(t)*1.3];
  [sphere,helix,network,tunnel,archive,wave].forEach((p,k)=>positions[k].set(p,i*3));
 }return positions
}
function Core({travel}){
 const group=useRef(),dots=useRef(),shader=useRef(),ring=useRef();
 const data=useMemo(()=>{const targets=shapes(),start=new Float32Array(N*3);for(let i=0;i<start.length;i++)start[i]=(seed(i+31)-.5)*15;return {targets,start}},[]);
 const color=useMemo(()=>new THREE.Color(colors[0]),[]);
 const uniforms=useMemo(()=>({uTime:{value:0},uColor:{value:new THREE.Color(colors[0])}}),[]);
 const starPositions=useMemo(()=>new Float32Array(Array.from({length:900*3},(_,i)=>(seed(i+900)-.5)*36)),[]);
 useFrame(({camera,clock},delta)=>{
  if(!dots.current)return;
  const dt=Math.min(delta,.05),s=Math.max(0,Math.min(5,travel.current.section||0)),t=travel.current,buf=dots.current.geometry.attributes.position,arr=buf.array,target=data.targets[s],time=clock.elapsedTime;
  for(let i=0;i<arr.length;i++){arr[i]+=(target[i]-arr[i])*Math.min(1,dt*2.1)}
  buf.needsUpdate=true;
  group.current.position.x=THREE.MathUtils.damp(group.current.position.x,[3.2,-3.5,-3.2,0,0,-3.5][s]+t.x*.45,2.8,dt);
  group.current.position.y=THREE.MathUtils.damp(group.current.position.y,Math.sin(t.progress*12)*.6,2.5,dt);
  group.current.rotation.y+=dt*(s===0?.27:.15);
  group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,t.y*.35+t.progress*2,2.5,dt);
  group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x,s===0?1.1:.86,2,dt));
  ring.current.rotation.z+=dt*.18;ring.current.visible=s===0||s===2;
  camera.position.x=THREE.MathUtils.damp(camera.position.x,t.x*.85,2,dt);camera.position.z=THREE.MathUtils.damp(camera.position.z,9.5-t.progress*1.8,2,dt);camera.lookAt(0,0,0);
  shader.current.uniforms.uTime.value=time;shader.current.uniforms.uColor.value.lerp(color.set(colors[s]),Math.min(1,dt*1.8));
 });
 return <><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[starPositions,3]}/></bufferGeometry><pointsMaterial color="#92bcc8" size={.026} transparent opacity={.46}/></points>
 <group ref={group} position={[3.2,0,0]}><points ref={dots} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.start,3]}/></bufferGeometry><shaderMaterial ref={shader} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} vertexShader={`
 uniform float uTime; varying float glow;
 void main(){vec3 p=position;float w=sin(uTime*1.1+p.y*4.0+p.x*2.1);p+=normalize(p+vec3(.001))*w*.035;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(28.0/-mv.z,1.,5.5);glow=.65+.35*w;}`} fragmentShader={`
 uniform vec3 uColor; varying float glow;
 void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.12,.5,d);gl_FragColor=vec4(uColor*(1.+.5*glow),a*glow);}`}/></points>
 <group ref={ring}>{[0,1,2,3].map(i=><mesh key={i} rotation={[.4+i*.7,i*.35,.1]}><torusGeometry args={[2.7+i*.13,.008,5,120]}/><meshBasicMaterial color={i%2?"#a198ea":"#6ff5df"} transparent opacity={.38}/></mesh>)}</group></group></>
}
export default function UniverseScene({travel}){return <div className="webgl"><Canvas dpr={[1,1.3]} camera={{position:[0,0,9.5],fov:51}} gl={{alpha:true,antialias:false,powerPreference:"low-power"}} fallback={null}><Core travel={travel}/></Canvas></div>}
