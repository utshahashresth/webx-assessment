"use client";

import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState } from "react";
import { Euler, type Group, MathUtils, type Mesh, Object3D, Vector3 } from "three";
import { statueKeyframes, statueStart } from "@/data/history";
import { useSmallerDevice } from "@/hooks/useSmallerDevice";
import { gsap, useGSAP } from "@/lib/gsap";

const MODEL = "/models/warrior-transformed.glb";
const EASE = 0.08;
const rad = MathUtils.degToRad;

useGLTF.preload(MODEL);

function Warrior() {
  const { nodes, materials } = useGLTF(MODEL);
  return (
    <group position={[-0.8, 0, 0]} scale={1.2}>
      <mesh geometry={(nodes.warriorStatue001 as Mesh).geometry} material={materials.warrior_033} rotation={[-Math.PI / 2, 0, 0]} />
    </group>
  );
}

const startTargets = () => ({
  position: new Vector3(...statueStart.position),
  rotation: new Euler(0, rad(statueStart.rotation[1]), 0),
  scale: new Vector3(...statueStart.scale),
  light: new Vector3(...statueStart.light),
});

/** Scrolling moves invisible targets; each frame the statue drifts 8% closer to them. */
function Statue() {
  const group = useRef<Group>(null);
  const [aim] = useState(() => new Object3D());
  const targets = useRef(startTargets());

  useGSAP(() => {
    const { position, rotation, scale, light } = targets.current;
    statueKeyframes.forEach((frame, i) => {
      const isHero = i === 0;
      const move = (target: object, to: gsap.TweenVars) =>
        gsap.to(target, {
          ...to,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: frame.trigger, start: isHero ? "top top" : "top bottom", end: isHero ? "bottom top" : "top top", scrub: 1 },
        });

      if (frame.position) move(position, frame.position);
      if (frame.light) move(light, frame.light);
      if (frame.scale) move(scale, { x: frame.scale, y: frame.scale, z: frame.scale });
      if (frame.rotation) move(rotation, Object.fromEntries(Object.entries(frame.rotation).map(([axis, degrees]) => [axis, rad(degrees)])));
    });
  });

  useFrame(() => {
    const statue = group.current;
    if (!statue) return;
    const { position, rotation, scale, light } = targets.current;
    statue.position.lerp(position, EASE);
    statue.rotation.x = MathUtils.lerp(statue.rotation.x, rotation.x, EASE);
    statue.rotation.y = MathUtils.lerp(statue.rotation.y, rotation.y, EASE);
    statue.scale.lerp(scale, EASE);
    // The light is aimed in world space but lives inside the turning statue.
    statue.updateMatrixWorld(true);
    aim.position.lerp(statue.worldToLocal(light.clone()), EASE);
  });

  return (
    <group ref={group} rotation={[0, rad(statueStart.rotation[1]), 0]}>
      <primitive object={aim} />
      <spotLight target={aim} position={[0, 1.1, -1.2]} angle={Math.PI / 12} penumbra={0.6} intensity={40} distance={3} color="#ff6222" />
      <spotLight position={[-2.5, 1, 0]} angle={Math.PI / 3} intensity={20} distance={4} color="#e0e0e0" />
      <Warrior />
    </group>
  );
}

export default function StatueScene() {
  const small = useSmallerDevice();
  return (
    <div className="fixed inset-0 z-0 bg-black">
      {/* Phones render at up to 1.5x: their 3x screens otherwise cost 4x the fill rate of a laptop. */}
      <Canvas camera={{ position: [0, 0, small ? 5 : 4], fov: 45 }} dpr={small ? [1, 1.5] : [1, 2]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <hemisphereLight color="#384353" groundColor="#0a0a0c" intensity={1.2} />
        <ambientLight color="#ffffff" intensity={0.5} />
        <directionalLight position={[0, 2, 4]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-3, 3, -2]} intensity={0.8} color="#94a3b8" />
        <Suspense fallback={null}>
          <Statue />
        </Suspense>
      </Canvas>
    </div>
  );
}
