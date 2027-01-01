import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// The camera follows the entire document scroll, not a five-state navigation index.
// These points form one continuous route through the chapter installations.
const CAMERA_ROUTE = [
  new THREE.Vector3(0, 0, 8.2),
  new THREE.Vector3(-0.38, 0.08, 2.2),
  new THREE.Vector3(0.38, -0.06, -4.1),
  new THREE.Vector3(-0.34, 0.08, -10.3),
  new THREE.Vector3(0.34, -0.04, -16.5),
  new THREE.Vector3(0, 0, -22.5)
];

const CHAPTERS = [
  { id: "source", z: 2.5, x: -1.35, y: .15, color: "#793D45", shape: "source" },
  { id: "mind", z: -3.7, x: 1.15, y: -.2, color: "#B58A55", shape: "mind" },
  { id: "toolkit", z: -9.9, x: -1.15, y: .25, color: "#542C36", shape: "toolkit" },
  { id: "work", z: -16.1, x: 1.2, y: -.1, color: "#793D45", shape: "work" },
  { id: "destination", z: -22.3, x: -.2, y: .25, color: "#B58A55", shape: "destination" }
];

function ChapterForm({ chapter, index, progress, reducedMotion }) {
  const group = useRef();
  const wire = useRef();
  const halo = useRef();
  const focusScale = useRef(.32);
  useFrame((_, delta) => {
    if (!group.current) return;
    // Five chapter anchors map to the five actual document sections (0, .25, .5, .75, 1).
    const focus = THREE.MathUtils.clamp(1 - Math.abs(progress * 4 - index) / 1.08, 0, 1);
    const targetScale = .32 + focus * .42;
    focusScale.current = THREE.MathUtils.damp(focusScale.current, targetScale, 3.2, delta);
    group.current.scale.setScalar(focusScale.current);
    if (!reducedMotion) {
      group.current.rotation.y += delta * (.018 + focus * .045);
      group.current.rotation.x = Math.sin(performance.now() * .00022 + index) * .035;
    }
    if (wire.current) wire.current.material.opacity = .08 + focus * .2;
    if (halo.current) halo.current.material.opacity = .025 + focus * .11;
  });
  return (
    <group ref={group} position={[chapter.x, chapter.y, chapter.z]}>
      <mesh ref={halo} scale={1.72}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color={chapter.color} transparent opacity={.04} depthWrite={false} />
      </mesh>
      {chapter.shape === "source" && <mesh><dodecahedronGeometry args={[1, 0]} /><meshPhysicalMaterial color={chapter.color} metalness={.45} roughness={.34} clearcoat={.55} /></mesh>}
      {chapter.shape === "mind" && <mesh><torusKnotGeometry args={[.72, .12, 100, 8, 2, 5]} /><meshPhysicalMaterial color={chapter.color} metalness={.55} roughness={.32} clearcoat={.6} /></mesh>}
      {chapter.shape === "toolkit" && <mesh><octahedronGeometry args={[.9, 0]} /><meshPhysicalMaterial color={chapter.color} metalness={.48} roughness={.35} /></mesh>}
      {chapter.shape === "work" && <mesh><icosahedronGeometry args={[.9, 0]} /><meshPhysicalMaterial color={chapter.color} metalness={.48} roughness={.35} /></mesh>}
      {chapter.shape === "destination" && <mesh><torusGeometry args={[.72, .09, 12, 64]} /><meshPhysicalMaterial color={chapter.color} metalness={.58} roughness={.3} /></mesh>}
      <mesh ref={wire} scale={1.12}>
        <icosahedronGeometry args={[.92, 0]} />
        <meshBasicMaterial color="#D9C4A2" wireframe transparent opacity={.1} />
      </mesh>
      <mesh rotation={[Math.PI / 2.8, .2, 0]} scale={1.42}>
        <torusGeometry args={[.78, .012, 6, 72]} />
        <meshBasicMaterial color="#D9C4A2" transparent opacity={.24} />
      </mesh>
      <mesh position={[1.12, .22, .12]}>
        <sphereGeometry args={[.045, 12, 12]} />
        <meshBasicMaterial color="#E8D7BC" />
      </mesh>
      <mesh position={[-.92, -.48, .18]}>
        <sphereGeometry args={[.028, 10, 10]} />
        <meshBasicMaterial color="#B58A55" />
      </mesh>
    </group>
  );
}


const PROJECT_POSITIONS = [
  [-.95, .55, -15.9], [-.35, -.55, -16.25], [.35, .62, -16.55],
  [.95, -.48, -16.85], [1.45, .42, -17.15], [1.9, -.28, -17.45]
];

function ProjectNode({ position, index, selectedIndex, reducedMotion }) {
  const group = useRef();
  const wireMaterial = useRef();
  const selected = index === selectedIndex;
  useFrame((_, delta) => {
    if (!group.current) return;
    const active = index === selectedIndex;
    const target = active ? .235 : .115;
    const next = THREE.MathUtils.damp(group.current.scale.x, target, active ? 5.5 : 4, delta);
    group.current.scale.setScalar(next);
    if (!reducedMotion) {
      group.current.rotation.y += delta * (active ? .2 : .055);
      group.current.rotation.x += delta * (active ? .07 : .018);
    }
    if (wireMaterial.current) wireMaterial.current.opacity = THREE.MathUtils.damp(wireMaterial.current.opacity, active ? .96 : .34, 5, delta);
  });
  return (
    <group ref={group} position={position}>
      <mesh scale={1.8}>
        <sphereGeometry args={[1, 18, 12]} />
        <meshBasicMaterial color={index % 2 ? "#B58A55" : "#793D45"} transparent opacity={.055} depthWrite={false} />
      </mesh>
      {index === 0 && <mesh><dodecahedronGeometry args={[1, 0]} /><meshPhysicalMaterial color="#793D45" metalness={.5} roughness={.3} /></mesh>}
      {index === 1 && <mesh><torusKnotGeometry args={[.72, .14, 64, 8, 2, 3]} /><meshPhysicalMaterial color="#B58A55" metalness={.55} roughness={.28} /></mesh>}
      {index === 2 && <mesh><boxGeometry args={[1.45, 1.45, 1.45]} /><meshPhysicalMaterial color="#793D45" metalness={.42} roughness={.34} /></mesh>}
      {index === 3 && <mesh><octahedronGeometry args={[1.05, 0]} /><meshPhysicalMaterial color="#B58A55" metalness={.48} roughness={.32} /></mesh>}
      {index === 4 && <mesh><icosahedronGeometry args={[1.05, 1]} /><meshPhysicalMaterial color="#793D45" metalness={.52} roughness={.3} wireframe /></mesh>}
      {index === 5 && <mesh><torusGeometry args={[.72, .16, 10, 36]} /><meshPhysicalMaterial color="#B58A55" metalness={.52} roughness={.3} /></mesh>}
      <mesh scale={1.16}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          ref={wireMaterial}
          color="#D9C4A2"
          wireframe
          transparent
          opacity={selected ? .96 : .34}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.6, .35, 0]} scale={1.48}>
        <torusGeometry args={[.82, .018, 5, 42]} />
        <meshBasicMaterial color="#D9C4A2" transparent opacity={selected ? .68 : .22} />
      </mesh>
    </group>
  );
}

function ProjectConstellation({ selectedIndex, reducedMotion }) {
  const focusRing = useRef();
  const focusCore = useRef();
  const ringTarget = useRef(new THREE.Vector3(...PROJECT_POSITIONS[0]));
  const linkGeometry = useMemo(() => {
    const points = PROJECT_POSITIONS.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, false, "catmullrom", .3), 100, .009, 5, false);
  }, []);
  useEffect(() => () => linkGeometry.dispose(), [linkGeometry]);
  useFrame((_, delta) => {
    const selectedPosition = PROJECT_POSITIONS[THREE.MathUtils.clamp(selectedIndex, 0, PROJECT_POSITIONS.length - 1)];
    ringTarget.current.set(selectedPosition[0], selectedPosition[1], selectedPosition[2] + .015);
    if (focusRing.current) {
      focusRing.current.position.lerp(ringTarget.current, Math.min(1, delta * (reducedMotion ? 18 : 4.5)));
      const pulse = reducedMotion ? 1 : 1 + Math.sin(performance.now() * .0018) * .045;
      focusRing.current.scale.setScalar(pulse);
    }
    if (focusCore.current) focusCore.current.position.lerp(ringTarget.current, Math.min(1, delta * (reducedMotion ? 18 : 4.5)));
  });
  return (
    <group>
      <mesh geometry={linkGeometry}>
        <meshBasicMaterial color="#D9C4A2" transparent opacity={.22} />
      </mesh>
      {PROJECT_POSITIONS.map((position, index) => (
        <ProjectNode key={index} position={position} index={index} selectedIndex={selectedIndex} reducedMotion={reducedMotion} />
      ))}
      <mesh ref={focusRing}>
        <torusGeometry args={[.48, .018, 6, 56]} />
        <meshBasicMaterial color="#D9C4A2" transparent opacity={.78} />
      </mesh>
      <mesh ref={focusCore}>
        <sphereGeometry args={[.045, 12, 12]} />
        <meshBasicMaterial color="#F0E7DC" />
      </mesh>
    </group>
  );
}

function CurrentPath() {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.2, -1.25, 7),
      new THREE.Vector3(-1.8, -.65, 4),
      new THREE.Vector3(-1.1, .45, 1),
      new THREE.Vector3(.2, .7, -2),
      new THREE.Vector3(1.6, -.35, -5),
      new THREE.Vector3(.9, -.7, -8),
      new THREE.Vector3(-1.5, .45, -11),
      new THREE.Vector3(-1.7, .7, -14),
      new THREE.Vector3(1.55, -.45, -17),
      new THREE.Vector3(1.4, -.2, -20),
      new THREE.Vector3(-.2, .5, -24)
    ], false, "catmullrom", .38);
    return new THREE.TubeGeometry(curve, 220, .012, 6, false);
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry}>
    <meshBasicMaterial color="#D9C4A2" transparent opacity={.3} />
  </mesh>;
}

function Scene({ progress, reducedMotion, isMobile, selectedProject }) {
  const route = useMemo(() => new THREE.CatmullRomCurve3(CAMERA_ROUTE, false, "catmullrom", .35), []);
  const cameraPosition = useRef(new THREE.Vector3());
  const lookPosition = useRef(new THREE.Vector3());
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());
  const projectTarget = useRef(new THREE.Vector3());
  const projectCameraPosition = useRef(new THREE.Vector3());
  const chapterTarget = useRef(new THREE.Vector3());
  const chapterCameraPosition = useRef(new THREE.Vector3());
  const focusProgress = useRef(progress);
  const cameraReady = useRef(false);

  useFrame(({ camera }, delta) => {
    // Seed the smoothing buffers from the real route position on the first frame.
    // This prevents the camera travelling in from the origin on initial mount.
    if (!cameraReady.current) {
      route.getPointAt(progress, cameraPosition.current);
      route.getPointAt(Math.min(1, progress + (isMobile ? .105 : .12)), lookPosition.current);
      camera.position.copy(cameraPosition.current);
      camera.lookAt(lookPosition.current);
      focusProgress.current = progress;
      cameraReady.current = true;
    }

    // Scroll remains the single source of truth. The camera eases along the same
    // reversible route in both directions, including when a chapter is resized.
    focusProgress.current += (progress - focusProgress.current) * Math.min(1, delta * (reducedMotion ? 18 : 7));
    const p = THREE.MathUtils.clamp(focusProgress.current, 0, 1);
    route.getPointAt(p, desiredPosition.current);
    route.getPointAt(Math.min(1, p + (isMobile ? .105 : .12)), desiredLook.current);

    // Each chapter installation is treated as a spatial destination. A soft
    // focus envelope draws the camera slightly toward the installation as its
    // matching content enters view, then releases it back to the shared route.
    // This is deliberately a composition cue, not a hard scene transition.
    const chapterCoordinate = p * (CHAPTERS.length - 1);
    const chapterIndex = Math.min(CHAPTERS.length - 2, Math.floor(chapterCoordinate));
    const chapterBlend = THREE.MathUtils.smoothstep(chapterCoordinate - chapterIndex, 0, 1);
    const chapterA = CHAPTERS[chapterIndex];
    const chapterB = CHAPTERS[chapterIndex + 1];

    // Interpolate between the two neighbouring chapter installations. This
    // makes the camera composition travel through the actual chapter sequence
    // instead of switching its target to the nearest installation at midpoints.
    chapterTarget.current.set(
      THREE.MathUtils.lerp(chapterA.x, chapterB.x, chapterBlend),
      THREE.MathUtils.lerp(chapterA.y, chapterB.y, chapterBlend),
      THREE.MathUtils.lerp(chapterA.z, chapterB.z, chapterBlend)
    );
    chapterCameraPosition.current.set(
      chapterTarget.current.x * (isMobile ? .18 : .28),
      chapterTarget.current.y * .18,
      chapterTarget.current.z + (isMobile ? 5.1 : 5.8)
    );
    const chapterFocus = THREE.MathUtils.smoothstep(
      1 - Math.abs(chapterCoordinate - Math.round(chapterCoordinate)) / 1.18,
      0,
      1
    );
    desiredLook.current.lerp(chapterTarget.current, chapterFocus * (isMobile ? .16 : .22));
    desiredPosition.current.lerp(chapterCameraPosition.current, chapterFocus * (isMobile ? .12 : .17));

    // In the Work chapter, frame the selected project as a destination in the
    // same environment. Blend both camera position and look target so the marker
    // is genuinely approached rather than merely changing the direction of view.
    const workFocus = THREE.MathUtils.smoothstep(1 - Math.abs(p - .75) / (isMobile ? .2 : .17), 0, 1);
    const project = PROJECT_POSITIONS[THREE.MathUtils.clamp(selectedProject, 0, PROJECT_POSITIONS.length - 1)];
    projectTarget.current.set(project[0], project[1], project[2]);
    const projectCameraOffset = isMobile ? 3.9 : 4.8;
    projectCameraPosition.current.set(
      project[0] * (isMobile ? .72 : .82),
      project[1] * (isMobile ? .55 : .68),
      project[2] + projectCameraOffset
    );
    const framing = isMobile ? .58 : .76;
    desiredLook.current.lerp(projectTarget.current, workFocus * framing);
    desiredPosition.current.lerp(projectCameraPosition.current, workFocus * (isMobile ? .34 : .42));

    const easing = Math.min(1, delta * (reducedMotion ? 18 : 3.2));
    cameraPosition.current.lerp(desiredPosition.current, easing);
    lookPosition.current.lerp(desiredLook.current, easing);
    camera.position.copy(cameraPosition.current);
    camera.lookAt(lookPosition.current);
  });

  return <>
    <color attach="background" args={["#191315"]} />
    <fog attach="fog" args={["#191315", 11, 31]} />
    <ambientLight intensity={.58} />
    <pointLight position={[3, 4, 3]} intensity={9} color="#D9C4A2" distance={17} />
    <pointLight position={[-4, -1, -8]} intensity={6} color="#793D45" distance={16} />
    <directionalLight position={[-3, 5, 4]} intensity={.7} color="#F0E7DC" />
    <CurrentPath />
    {CHAPTERS.map((chapter, index) => <ChapterForm key={chapter.id} chapter={chapter} index={index} progress={progress} reducedMotion={reducedMotion} />)}
    <ProjectConstellation selectedIndex={selectedProject} reducedMotion={reducedMotion} />
  </>;
}

class SceneErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { this.props.onFailure?.(error); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function JourneyCanvas({ selectedProject = 0 }) {
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia?.("(max-width: 900px)").matches ?? false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const chapterIds = ["stage-intro", "stage-about", "stage-capabilities", "stage-work", "stage-connect"];
        const anchors = chapterIds.map((id, index) => {
          const node = document.getElementById(id);
          const top = node ? node.getBoundingClientRect().top + window.scrollY : (maxScroll * index) / 4;
          return { y: THREE.MathUtils.clamp(top, 0, maxScroll), progress: index / 4 };
        });
        const y = THREE.MathUtils.clamp(window.scrollY, 0, maxScroll);
        let mapped = anchors[0].progress;
        for (let i = 0; i < anchors.length - 1; i += 1) {
          const start = anchors[i];
          const end = anchors[i + 1];
          if (y >= start.y && y <= end.y) {
            const span = Math.max(1, end.y - start.y);
            const local = THREE.MathUtils.clamp((y - start.y) / span, 0, 1);
            mapped = THREE.MathUtils.lerp(start.progress, end.progress, local);
            break;
          }
          if (y > end.y) mapped = end.progress;
        }
        setProgress(mapped);
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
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
  return <div className="journey-canvas" aria-hidden="true" data-journey-progress={progress.toFixed(3)} data-viewport={isMobile ? "compact" : "wide"}>
    <SceneErrorBoundary onFailure={() => setFailed(true)}>
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 8.2], fov: isMobile ? 54 : 46, near: .1, far: 45 }} gl={{ alpha: false, antialias: !isMobile, powerPreference: "low-power" }} fallback={null} frameloop={paused ? "never" : "always"}>
        <Suspense fallback={null}><Scene progress={progress} reducedMotion={reducedMotion} isMobile={isMobile} selectedProject={selectedProject} /></Suspense>
      </Canvas>
    </SceneErrorBoundary>
  </div>;
}
