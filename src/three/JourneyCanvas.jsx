import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function usePageProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return progress;
}

function CurrentRibbon({ progress, reducedMotion }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.5, -1.9, -3), new THREE.Vector3(-3.2, 1.1, -1.5),
    new THREE.Vector3(-.8, -.9, 0), new THREE.Vector3(1.8, 1.35, -1.4),
    new THREE.Vector3(4.6, -.7, -3), new THREE.Vector3(2.8, -1.7, -5),
    new THREE.Vector3(-.6, .7, -6), new THREE.Vector3(-4.2, -.6, -8),
    new THREE.Vector3(-1.2, 1.6, -10), new THREE.Vector3(3.8, -.8, -12)
  ], false, "catmullrom", .42), []);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 180, .045, 8, false), [curve]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D9C4A2", metalness: .78, roughness: .28, emissive: "#6B4430", emissiveIntensity: .38, transparent: true, opacity: .72 }), []);
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * .12) * .025 + progress * .12;
  });
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  return <mesh ref={ref} geometry={geometry} material={material} />;
}

function Sculpture({ progress, reducedMotion }) {
  const group = useRef();
  const rings = useRef();
  useFrame((state, delta) => {
    if (!group.current || !rings.current) return;
    const target = progress * Math.PI * 1.6;
    group.current.rotation.y += (target - group.current.rotation.y) * Math.min(1, delta * 1.6);
    if (!reducedMotion) {
      rings.current.rotation.x += delta * .055;
      rings.current.rotation.z -= delta * .035;
    }
  });
  return <group ref={group} position={[0, 0, -2]}>
    <mesh>
      <icosahedronGeometry args={[1.18, 2]} />
      <meshPhysicalMaterial color="#542C36" metalness={.55} roughness={.24} clearcoat={.9} clearcoatRoughness={.18} />
    </mesh>
    <mesh scale={1.28}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#D9C4A2" wireframe transparent opacity={.19} />
    </mesh>
    <group ref={rings}>
      <mesh rotation={[Math.PI / 2.8, .2, .3]}>
        <torusGeometry args={[1.65, .012, 8, 160]} />
        <meshStandardMaterial color="#B58A55" metalness={.9} roughness={.3} />
      </mesh>
      <mesh rotation={[.6, 1.1, -.5]}>
        <torusGeometry args={[1.92, .008, 8, 160]} />
        <meshStandardMaterial color="#D9C4A2" metalness={.8} roughness={.36} transparent opacity={.62} />
      </mesh>
    </group>
  </group>;
}

function FloatingFragments({ progress, reducedMotion }) {
  const refs = useRef([]);
  const items = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    position: [Math.sin(i * 2.4) * (2.3 + (i % 3) * .55), Math.cos(i * 1.7) * 2.1, -1 - (i % 8) * 1.55],
    scale: .025 + (i % 4) * .012
  })), []);
  useFrame((state) => {
    if (reducedMotion) return;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.position.y = items[i].position[1] + Math.sin(state.clock.elapsedTime * .35 + i) * .11;
      mesh.rotation.x = state.clock.elapsedTime * .08 + i;
    });
  });
  return <group>{items.map((item, i) => <mesh key={i} ref={node => refs.current[i] = node} position={item.position} scale={item.scale}>
    <octahedronGeometry args={[1, 0]} />
    <meshStandardMaterial color="#D9C4A2" emissive="#B58A55" emissiveIntensity={.28} metalness={.7} roughness={.32} />
  </mesh>)}</group>;
}

function Scene({ progress, reducedMotion }) {
  const cameraTarget = useRef(new THREE.Vector3(0, 0, 9));
  useFrame(({ camera }, delta) => {
    const p = progress;
    const target = new THREE.Vector3(Math.sin(p * Math.PI * 2) * .55, Math.sin(p * Math.PI * 3) * .18, 9 - p * 2.5);
    cameraTarget.current.lerp(target, Math.min(1, delta * 1.25));
    camera.position.copy(cameraTarget.current);
    camera.lookAt(Math.sin(p * Math.PI * 2) * .25, 0, -2.6 - p * 3);
  });
  return <>
    <color attach="background" args={["#191315"]} />
    <fog attach="fog" args={["#191315", 10, 25]} />
    <ambientLight intensity={.7} />
    <pointLight position={[4, 4, 3]} intensity={28} color="#D9C4A2" distance={18} />
    <pointLight position={[-5, -2, -4]} intensity={18} color="#793D45" distance={16} />
    <directionalLight position={[-3, 5, 4]} intensity={1.4} color="#F0E7DC" />
    <CurrentRibbon progress={progress} reducedMotion={reducedMotion} />
    <Sculpture progress={progress} reducedMotion={reducedMotion} />
    <FloatingFragments progress={progress} reducedMotion={reducedMotion} />
  </>;
}

export default function JourneyCanvas() {
  const progress = usePageProgress();
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);
  if (failed) return null;
  return <div className="journey-canvas" aria-hidden="true">
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 42, near: .1, far: 40 }}
      gl={{ alpha: false, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => { gl.setClearColor("#191315", 1); }}
      fallback={<span />}
    >
      <Suspense fallback={null}><Scene progress={progress} reducedMotion={reducedMotion} /></Suspense>
    </Canvas>
  </div>;
}
