import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Space({ travel }) {
  const group = useRef();
  const rings = useRef();
  const { stars, nodes, lines } = useMemo(() => {
    const nodes = Array.from({length:180},(_,i)=>{
      const y=1-2*(i+.5)/180, a=i*2.399963, r=Math.sqrt(1-y*y);
      return new THREE.Vector3(r*Math.cos(a),y,r*Math.sin(a)).multiplyScalar(2.4);
    });
    const lines=[];
    for(let i=0;i<nodes.length;i++) for(let j=i+1;j<nodes.length;j++) if(nodes[i].distanceTo(nodes[j])<.72) lines.push(...nodes[i].toArray(),...nodes[j].toArray());
    const stars=Array.from({length:650},(_,i)=>[
      Math.sin(i*127.1)*15,Math.cos(i*311.7)*10,-30+(i%101)/3
    ]).flat();
    return { stars:new Float32Array(stars),nodes:new Float32Array(nodes.flatMap(v=>v.toArray())),lines:new Float32Array(lines) };
  },[]);
  useFrame(({camera},dt)=>{
    if(!group.current) return;
    dt=Math.min(dt,.05);
    const {progress,x,y}=travel.current;
    const phase=progress*Math.PI*4;
    camera.position.x=THREE.MathUtils.damp(camera.position.x,x*.6,4,dt);
    camera.position.y=THREE.MathUtils.damp(camera.position.y,y*.35,4,dt);
    camera.position.z=THREE.MathUtils.damp(camera.position.z,9.5-progress*2,3,dt);
    camera.lookAt(0,0,0);
    group.current.position.x=THREE.MathUtils.damp(group.current.position.x,Math.cos(phase)*3.25,3,dt);
    group.current.position.y=THREE.MathUtils.damp(group.current.position.y,Math.sin(phase)*1.1,3,dt);
    group.current.rotation.y+=dt*.24;
    group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,progress*3+y*.25,3,dt);
    rings.current.rotation.z+=dt*.15;
  });
  return <>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars,3]}/></bufferGeometry><pointsMaterial color="#b8dfff" size={.042} transparent opacity={.65}/></points>
    <group ref={group} position={[3.25,0,0]}>
      <mesh><icosahedronGeometry args={[2.4,2]}/><meshBasicMaterial color="#28dbea" wireframe transparent opacity={.13}/></mesh>
      <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[nodes,3]}/></bufferGeometry><pointsMaterial color="#a9f8ff" size={.045} transparent opacity={.9}/></points>
      <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines,3]}/></bufferGeometry><lineBasicMaterial color="#27d8ed" transparent opacity={.40}/></lineSegments>
      <group ref={rings}>{[0,1,2].map(i=><mesh key={i} rotation={[.75+i*.7,i*.55,.15]}><torusGeometry args={[2.8+i*.2,.011,6,128]}/><meshBasicMaterial color={i===2?"#8b83ff":"#64e6ef"} transparent opacity={.58}/></mesh>)}</group>
    </group>
  </>;
}
export default function CinematicSpace({travel}){
  return <Canvas camera={{position:[0,0,9.5],fov:54}} dpr={[1,1.35]} gl={{alpha:true,antialias:false,powerPreference:"low-power"}} fallback={null}><Space travel={travel}/></Canvas>;
}
