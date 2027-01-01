import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CHAPTERS = [
  { id: "source", z: 2.5, x: -1.35, y: .15, color: "#793D45" },
  { id: "mind", z: -3.7, x: 1.15, y: -.2, color: "#B58A55" },
  { id: "toolkit", z: -9.9, x: -1.15, y: .25, color: "#542C36" },
  { id: "work", z: -16.1, x: 1.2, y: -.1, color: "#793D45" },
  { id: "destination", z: -22.3, x: -.2, y: .25, color: "#B58A55" }
];

function ChapterForm({ chapter, index, progress, reducedMotion, paused }) {
  const group = useRef();
  const wire = useRef();
  const targetScale = useRef(new THREE.Vector3(1, 1, 1));
  useFrame((state, delta) => {
    if (!group.current) return;
    const focus = Math.max(0, 1 - Math.abs(progress * 4 - index) / 1.05);
    const scale = .72 + focus * .34;
    targetScale.current.set(scale, scale, scale);
    group.current.scale.lerp(targetScale.current, Math.min(1, delta * 2));
    if (!reducedMotion && !paused) group.current.rotation.y += delta * (.045 + focus * .055);
    group.current.rotation.x = Math.sin(index * 1.7) * .12 + focus * .08;
    if (wire.current) wire.current.material.opacity = .13 + focus * .2;
  });
  return <group ref={group} position={[chapter.x, chapter.y, chapter.z]}>
    {index === 0 && <mesh><dodecahedronGeometry args={[.86, 1]} /><meshPhysicalMaterial color={chapter.color} metalness={.52} roughness={.25} clearcoat={.9} /></mesh>}
    {index === 1 && <mesh><torusKnotGeometry args={[.62, .16, 150, 12, 2, 5]} /><meshPhysicalMaterial color={chapter.color} metalness={.76} roughness={.24} clearcoat={1} /></mesh>}
    {index === 2 && <mesh><octahedronGeometry args={[.9, 1]} /><meshPhysicalMaterial color={chapter.color} metalness={.68} roughness={.22} transmission={.08} thickness={.6} /></mesh>}
    {index === 3 && <mesh><icosahedronGeometry args={[.82, 2]} /><meshPhysicalMaterial color={chapter.color} metalness={.64} roughness={.3} clearcoat={.8} /></mesh>}
    {index === 4 && <mesh><torusGeometry args={[.72, .2, 24, 96]} /><meshPhysicalMaterial color={chapter.color} metalness={.78} roughness={.2} clearcoat={1} /></mesh>}
    <mesh ref={wire} scale={1.22}>
      {index === 1 ? <torusKnotGeometry args={[.62, .16, 100, 8, 2, 5]} /> : <icosahedronGeometry args={[.9, 1]} />}
      <meshBasicMaterial color="#D9C4A2" wireframe transparent opacity={.2} />
    </mesh>
    <mesh rotation={[Math.PI / 2.7, .3, .2]}><torusGeometry args={[1.25, .009, 8, 120]} /><meshStandardMaterial color="#D9C4A2" metalness={.9} roughness={.3} transparent opacity={.5} /></mesh>
  </group>;
}

function CurrentRibbon({ reducedMotion, paused }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.6, -1.7, 5), new THREE.Vector3(-2.6, 1.1, 1), new THREE.Vector3(1.4, -.9, -2),
    new THREE.Vector3(3.2, 1.2, -5), new THREE.Vector3(-2.8, -.8, -8), new THREE.Vector3(-3.2, 1.2, -12),
    new THREE.Vector3(2.8, -.8, -15), new THREE.Vector3(3.1, 1.1, -19), new THREE.Vector3(-1.2, -.4, -24), new THREE.Vector3(1.8, 1.1, -27)
  ], false, "catmullrom", .42), []);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 240, .035, 8, false), [curve]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D9C4A2", metalness: .8, roughness: .26, emissive: "#6B4430", emissiveIntensity: .3, transparent: true, opacity: .7 }), []);
  const ribbon = useRef();
  useFrame((state) => { if (ribbon.current && !reducedMotion && !paused) ribbon.current.rotation.z = Math.sin(state.clock.elapsedTime * .1) * .018; });
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  return <mesh ref={ribbon} geometry={geometry} material={material} />;
}

function Scene({ progress, reducedMotion, paused, isMobile }) {
  const cameraTarget = useRef(new THREE.Vector3(0, 0, 8.2));
  const lookTarget = useRef(new THREE.Vector3(0, 0, .4));
  const nextCamera = useRef(new THREE.Vector3());
  const nextLook = useRef(new THREE.Vector3());
  useFrame(({ camera }, delta) => {
    const z = 8.2 - progress * 27;
    nextCamera.current.set(Math.sin(progress * Math.PI * 4) * (isMobile ? .28 : .62), Math.sin(progress * Math.PI * 5) * (isMobile ? .12 : .22), z);
    nextLook.current.set(Math.sin(progress * Math.PI * 4) * (isMobile ? .12 : .25), 0, z - (isMobile ? 8.6 : 7.8));
    cameraTarget.current.lerp(nextCamera.current, Math.min(1, delta * 1.65));
    lookTarget.current.lerp(nextLook.current, Math.min(1, delta * 1.65));
    camera.position.copy(cameraTarget.current);
    camera.lookAt(lookTarget.current);
  });
  return <>
    <color attach="background" args={["#191315"]} /><fog attach="fog" args={["#191315", 13, 36]} />
    <ambientLight intensity={.72} /><pointLight position={[4, 5, 4]} intensity={24} color="#D9C4A2" distance={22} />
    <pointLight position={[-5, -2, -8]} intensity={17} color="#793D45" distance={22} /><directionalLight position={[-3, 5, 4]} intensity={1.25} color="#F0E7DC" />
    <CurrentRibbon reducedMotion={reducedMotion} paused={paused} />
    {CHAPTERS.map((chapter, index) => <ChapterForm key={chapter.id} chapter={chapter} index={index} progress={progress} reducedMotion={reducedMotion} paused={paused} />)}
  </>;
}

class SceneErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { this.props.onFailure?.(error); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function JourneyCanvas({ stageIndex = 0 }) {
  const progress = Math.min(1, Math.max(0, Number(stageIndex) / 4 || 0));
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia?.("(max-width: 767px)").matches ?? false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const update = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  if (failed) return null;
  return <div className="journey-canvas" aria-hidden="true">
    <SceneErrorBoundary onFailure={() => setFailed(true)}>
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 8.2], fov: isMobile ? 49 : 43, near: .1, far: 55 }} gl={{ alpha: false, antialias: true, powerPreference: "low-power" }} fallback={null}>
        <Suspense fallback={null}><Scene progress={progress} reducedMotion={reducedMotion} paused={paused} isMobile={isMobile} /></Suspense>
      </Canvas>
    </SceneErrorBoundary>
  </div>;
}
