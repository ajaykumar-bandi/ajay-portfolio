import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

function NeuralSphere() {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.3;
    group.current.rotation.x += delta * 0.1;
  });

  return (
    <>
      <Stars
        radius={50}
        depth={40}
        count={1500}
        factor={4}
        fade
        speed={1}
      />

      <Sparkles
        count={150}
        scale={8}
        size={3}
        speed={0.6}
        color="#22d3ee"
      />

      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[2.4, 3]} />

          <meshBasicMaterial
            color="#00e5ff"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>

        {[0, 1, 2, 3].map((index) => (
          <mesh
            key={index}
            rotation={[
              index * Math.PI / 4,
              index * 0.5,
              index * 0.3
            ]}
          >
            <torusGeometry
              args={[2.7 + index * 0.15, 0.015, 12, 160]}
            />

            <meshBasicMaterial
              color={index % 2 === 0 ? "#22d3ee" : "#818cf8"}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function Universe() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div className="universe-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        dpr={[1, 1.5]}
        fallback={null}
      >
        <NeuralSphere />
      </Canvas>
    </div>
  );
}
