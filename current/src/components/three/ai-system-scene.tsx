"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Point = [number, number, number];

const nodes: Point[] = [
  [0, 0, 0], [0.84, 0.32, 0.16], [-0.76, 0.5, -0.26], [0.44, -0.88, 0.42], [-0.96, -0.58, 0.12], [0.14, 1.05, -0.34],
  [1.38, 0.76, -0.45], [1.52, -0.38, 0.02], [-1.42, 0.12, 0.32], [-0.42, -1.34, -0.22], [0.72, 1.45, 0.18],
];
const connections = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [1, 7], [2, 8], [3, 9], [5, 10], [6, 10], [4, 8], [2, 5]];
const flowPaths = [[0, 1], [2, 0], [0, 3], [5, 10]];

function FlowPulse({ from, to, accent, offset }: { from: Point; to: Point; accent: string; offset: number }) {
  const pulse = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!pulse.current) return;
    const t = (clock.getElapsedTime() * 0.2 + offset) % 1;
    pulse.current.position.set(THREE.MathUtils.lerp(from[0], to[0], t), THREE.MathUtils.lerp(from[1], to[1], t), THREE.MathUtils.lerp(from[2], to[2], t));
  });
  return <mesh ref={pulse}><sphereGeometry args={[0.027, 8, 8]} /><meshBasicMaterial color={accent} transparent opacity={0.88} /></mesh>;
}

function KnowledgeSystem({ reduced }: { reduced: boolean }) {
  const { resolvedTheme } = useTheme();
  const accent = resolvedTheme === "light" ? "#0f766e" : "#36d7c2";
  const muted = resolvedTheme === "light" ? "#64748b" : "#9aaabe";
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reduced || !group.current) return;
    group.current.rotation.y += delta * 0.045;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.09 - 0.08, 1.5, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, state.pointer.x * 0.06, 1.5, delta);
  });

  return <group ref={group} position={[0.7, -0.12, 0]}>
    {nodes.map((position, index) => <mesh key={position.join("-")} position={position}><sphereGeometry args={[index === 0 ? 0.105 : index < 6 ? 0.052 : 0.037, 12, 12]} /><meshStandardMaterial color={index === 0 ? accent : muted} emissive={index === 0 ? accent : muted} emissiveIntensity={index === 0 ? 0.5 : 0.1} roughness={0.55} /></mesh>)}
    {connections.map(([from, to]) => <Line key={`${from}-${to}`} points={[nodes[from], nodes[to]]} color={from === 0 || to === 0 ? accent : muted} transparent opacity={from === 0 || to === 0 ? 0.28 : 0.15} lineWidth={0.45} />)}
    {!reduced && flowPaths.map(([from, to], index) => <FlowPulse key={`${from}-${to}`} from={nodes[from]} to={nodes[to]} accent={accent} offset={index * 0.22} />)}
    <group rotation={[0.18, -0.32, 0.12]} position={[0.02, 0.05, -0.6]}><Line points={[[-1.55, 0.82, 0], [-0.3, 1.35, 0], [1.25, 0.86, 0]]} color={muted} transparent opacity={0.13} lineWidth={0.35} /></group>
    <group rotation={[-0.26, 0.24, 0.1]} position={[0, -0.1, 0.45]}><Line points={[[-1.42, -0.74, 0], [-0.18, -1.28, 0], [1.42, -0.76, 0]]} color={accent} transparent opacity={0.16} lineWidth={0.35} /></group>
  </group>;
}

function SceneClock() {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    let timer = 0;
    function update() {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(() => invalidate(), 1000 / 30);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, [invalidate]);
  return null;
}

function SystemCanvas({ reduced }: { reduced: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [0, 0, 4.6], fov: 42 }} gl={{ antialias: false, powerPreference: "high-performance" }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => setFailed(true), { once: true })}>
    <SceneClock />
    <ambientLight intensity={0.82} /><pointLight position={[1.4, 1.6, 3]} intensity={1.05} />
    <KnowledgeSystem reduced={reduced} />
  </Canvas>;
}

export function AiSystemScene({ reduced }: { reduced: boolean }) {
  return <SystemCanvas reduced={reduced} />;
}
