"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useMediaQuery } from "@/lib/useMediaQuery";

/* ------------------------------------------------------------------ */
/*  Procedural textures (no image downloads)                           */
/* ------------------------------------------------------------------ */

function makeTexture(draw, repeat = [1, 1]) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = 8;
  return tex;
}

// Deterministic random so the room looks identical on every visit.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawOak(ctx, size) {
  const rand = seeded(7);
  const rows = 8;
  const h = size / rows;
  for (let r = 0; r < rows; r++) {
    let x = -rand() * size * 0.5;
    while (x < size) {
      const w = size * (0.45 + rand() * 0.5);
      const tone = 150 + rand() * 30;
      ctx.fillStyle = `rgb(${tone + 22}, ${tone - 8}, ${tone - 52})`;
      ctx.fillRect(x, r * h, w, h);
      // grain
      for (let g = 0; g < 9; g++) {
        ctx.strokeStyle = `rgba(90, 60, 35, ${0.05 + rand() * 0.08})`;
        ctx.lineWidth = 0.6 + rand();
        ctx.beginPath();
        const gy = r * h + rand() * h;
        ctx.moveTo(x, gy);
        for (let i = 0; i <= 8; i++) ctx.lineTo(x + (w / 8) * i, gy + Math.sin(i + rand()) * 2.2);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(60, 40, 25, 0.55)";
      ctx.fillRect(x, r * h, 1.5, h);
      x += w;
    }
    ctx.fillStyle = "rgba(60, 40, 25, 0.5)";
    ctx.fillRect(0, r * h, size, 1.5);
  }
}

function drawMarble(ctx, size) {
  const rand = seeded(21);
  ctx.fillStyle = "#f1ede6";
  ctx.fillRect(0, 0, size, size);
  for (let v = 0; v < 14; v++) {
    ctx.strokeStyle = `rgba(${120 + rand() * 40}, ${110 + rand() * 30}, ${100 + rand() * 20}, ${0.1 + rand() * 0.25})`;
    ctx.lineWidth = 0.5 + rand() * 2.5;
    ctx.beginPath();
    let x = rand() * size;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < size) {
      x += (rand() - 0.5) * 60;
      y += 20 + rand() * 40;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawArt(ctx, size) {
  ctx.fillStyle = "#e8dccb";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#b5683f";
  ctx.beginPath();
  ctx.arc(size * 0.62, size * 0.4, size * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b2b28";
  ctx.fillRect(size * 0.12, size * 0.62, size * 0.5, size * 0.26);
  ctx.strokeStyle = "#b89b72";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size * 0.32, size * 0.62, size * 0.22, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#6c7150";
  ctx.beginPath();
  ctx.arc(size * 0.8, size * 0.78, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
}

/* ------------------------------------------------------------------ */
/*  Lighting moods                                                     */
/* ------------------------------------------------------------------ */

const MOODS = {
  day: {
    sun: 2.6,
    ambient: 0.55,
    hemi: 0.6,
    env: 0.85,
    lamp: 0,
    bulb: "#f6ead6",
    window: "#fff7e6",
    windowStrength: 1.6,
  },
  evening: {
    sun: 0.12,
    ambient: 0.12,
    hemi: 0.12,
    env: 0.22,
    lamp: 9,
    bulb: "#ffd29a",
    window: "#24304a",
    windowStrength: 1,
  },
};

const tmpColor = new THREE.Color();

/* ------------------------------------------------------------------ */
/*  Room                                                               */
/* ------------------------------------------------------------------ */

function archShape(width, height) {
  const r = width / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, 0);
  s.lineTo(r, 0);
  s.lineTo(r, height - r);
  s.absarc(0, height - r, r, 0, Math.PI, false);
  s.lineTo(-r, 0);
  return s;
}

function Hotspot({ position, title, text }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} className="pointer-events-auto">
      <div className="group/hs relative">
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span className="animate-wa-pulse absolute inset-0 rounded-full bg-gold/70" />
          <span className="relative h-2.5 w-2.5 rounded-full border border-white bg-gold" />
        </span>
        <span className="pointer-events-none absolute left-1/2 top-7 w-max -translate-x-1/2 translate-y-1 bg-ink/90 px-3 py-2 text-center opacity-0 shadow-xl backdrop-blur transition-all duration-500 group-hover/hs:translate-y-0 group-hover/hs:opacity-100">
          <span className="block font-serif text-sm text-white">{title}</span>
          <span className="block text-[0.55rem] uppercase tracking-[0.2em] text-gold">{text}</span>
        </span>
      </div>
    </Html>
  );
}

function Room({ palette, mode }) {
  const group = useRef(null);
  const sun = useRef(null);
  const ambient = useRef(null);
  const hemi = useRef(null);
  const lampLight = useRef(null);
  const tableLight = useRef(null);

  const tex = useMemo(
    () => ({
      oak: makeTexture(drawOak, [2.2, 2.2]),
      marble: makeTexture(drawMarble),
      art: makeTexture(drawArt),
    }),
    []
  );

  const mats = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ color: "#efe9df", roughness: 0.95 }),
      sofa: new THREE.MeshStandardMaterial({ color: "#ddd0bc", roughness: 1 }),
      accent: new THREE.MeshStandardMaterial({ color: "#b89b72", roughness: 0.85 }),
      rug: new THREE.MeshStandardMaterial({ color: "#d6c8b3", roughness: 1 }),
      floor: new THREE.MeshStandardMaterial({ map: tex.oak, roughness: 0.55 }),
      plinth: new THREE.MeshStandardMaterial({ color: "#20211f", roughness: 0.7 }),
      marble: new THREE.MeshStandardMaterial({ map: tex.marble, roughness: 0.25 }),
      travertine: new THREE.MeshStandardMaterial({ color: "#cdbca2", roughness: 0.8 }),
      walnut: new THREE.MeshStandardMaterial({ color: "#4a3427", roughness: 0.55 }),
      brass: new THREE.MeshStandardMaterial({ color: "#c09a5f", metalness: 1, roughness: 0.28 }),
      dark: new THREE.MeshStandardMaterial({ color: "#1e1e1c", roughness: 0.5 }),
      boucle: new THREE.MeshStandardMaterial({ color: "#f2ede4", roughness: 1 }),
      terracotta: new THREE.MeshStandardMaterial({ color: "#a65f3d", roughness: 0.9 }),
      leaf: new THREE.MeshStandardMaterial({ color: "#5f6d48", roughness: 0.8, flatShading: true }),
      trunk: new THREE.MeshStandardMaterial({ color: "#6b5440", roughness: 0.9 }),
      ceramic: new THREE.MeshStandardMaterial({ color: "#efe7da", roughness: 0.35 }),
      art: new THREE.MeshStandardMaterial({ map: tex.art, roughness: 0.9 }),
      window: new THREE.MeshBasicMaterial({ color: "#fff7e6", toneMapped: false }),
      bulb: new THREE.MeshBasicMaterial({ color: "#f6ead6", toneMapped: false }),
      shade: new THREE.MeshStandardMaterial({ color: "#c09a5f", metalness: 0.9, roughness: 0.35, side: THREE.DoubleSide }),
    }),
    [tex]
  );

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose());
      Object.values(tex).forEach((t) => t.dispose());
    },
    [mats, tex]
  );

  // Every mesh casts and receives shadows, except the glowing ones.
  useEffect(() => {
    group.current.traverse((o) => {
      if (o.isMesh && !(o.material instanceof THREE.MeshBasicMaterial)) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }, []);

  const lampCurve = useMemo(
    () =>
      new THREE.CubicBezierCurve3(
        new THREE.Vector3(0, 0.05, 0),
        new THREE.Vector3(0, 2.7, 0),
        new THREE.Vector3(1.3, 2.75, 0.4),
        new THREE.Vector3(2.15, 2.05, 0.7)
      ),
    []
  );
  const lampEnd = lampCurve.getPoint(1);
  const arch = useMemo(() => archShape(1.5, 2.3), []);
  const archFrame = useMemo(() => archShape(1.66, 2.42), []);

  const foliage = useMemo(() => {
    const rand = seeded(3);
    return Array.from({ length: 9 }, () => ({
      p: [(rand() - 0.5) * 0.8, 1.55 + rand() * 0.65, (rand() - 0.5) * 0.8],
      r: 0.2 + rand() * 0.18,
    }));
  }, []);

  // Smoothly ease every colour and light toward the selected palette and mood.
  useFrame((state, dt) => {
    const { scene } = state;
    const k = 1 - Math.pow(0.001, dt);
    const m = MOODS[mode];
    mats.wall.color.lerp(tmpColor.set(palette.wall), k);
    mats.sofa.color.lerp(tmpColor.set(palette.sofa), k);
    mats.accent.color.lerp(tmpColor.set(palette.accent), k);
    mats.rug.color.lerp(tmpColor.set(palette.rug), k);
    mats.window.color.lerp(tmpColor.set(m.window).multiplyScalar(m.windowStrength), k);
    mats.bulb.color.lerp(tmpColor.set(m.bulb).multiplyScalar(mode === "evening" ? 2.2 : 1), k);
    sun.current.intensity += (m.sun - sun.current.intensity) * k;
    ambient.current.intensity += (m.ambient - ambient.current.intensity) * k;
    hemi.current.intensity += (m.hemi - hemi.current.intensity) * k;
    lampLight.current.intensity += (m.lamp - lampLight.current.intensity) * k;
    tableLight.current.intensity += (m.lamp * 0.45 - tableLight.current.intensity) * k;
    scene.environmentIntensity += (m.env - scene.environmentIntensity) * k;
  });

  return (
    <group ref={group}>
      {/* Lights */}
      <ambientLight ref={ambient} intensity={0.55} />
      <hemisphereLight ref={hemi} args={["#fff6e8", "#8a7560", 0.6]} />
      <directionalLight
        ref={sun}
        position={[3.5, 7, 5]}
        intensity={2.6}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* Shell: plinth, oak floor, two walls */}
      <mesh position={[0, -0.32, 0]} material={mats.plinth}>
        <boxGeometry args={[6.5, 0.32, 6.5]} />
      </mesh>
      <mesh position={[0, -0.08, 0]} material={mats.floor}>
        <boxGeometry args={[6.3, 0.16, 6.3]} />
      </mesh>
      <mesh position={[0, 1.6, -3.07]} material={mats.wall}>
        <boxGeometry args={[6.3, 3.2, 0.16]} />
      </mesh>
      <mesh position={[-3.07, 1.6, 0]} material={mats.wall}>
        <boxGeometry args={[0.16, 3.2, 6.3]} />
      </mesh>
      {/* Skirting */}
      <mesh position={[0, 0.05, -2.98]} material={mats.accent}>
        <boxGeometry args={[6.3, 0.1, 0.02]} />
      </mesh>
      <mesh position={[-2.98, 0.05, 0]} material={mats.accent}>
        <boxGeometry args={[0.02, 0.1, 6.3]} />
      </mesh>

      {/* Arched window */}
      <group position={[1.35, 0.4, -2.985]}>
        <mesh material={mats.dark}>
          <shapeGeometry args={[archFrame]} />
        </mesh>
        <mesh position={[0, 0.06, 0.004]} material={mats.window}>
          <shapeGeometry args={[arch]} />
        </mesh>
        <mesh position={[0, 1.15, 0.01]} material={mats.dark}>
          <boxGeometry args={[0.03, 2.3, 0.02]} />
        </mesh>
        <mesh position={[0, 1.25, 0.01]} material={mats.dark}>
          <boxGeometry args={[1.5, 0.03, 0.02]} />
        </mesh>
      </group>

      {/* Rug */}
      <RoundedBox args={[3.6, 0.03, 2.5]} radius={0.012} position={[0.35, 0.015, 0.2]} material={mats.rug} />

      {/* Sofa */}
      <group position={[0.15, 0, -1.75]}>
        {[
          [-1.18, -0.38],
          [1.18, -0.38],
          [-1.18, 0.38],
          [1.18, 0.38],
        ].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.05, z]} material={mats.brass}>
            <cylinderGeometry args={[0.025, 0.02, 0.1, 12]} />
          </mesh>
        ))}
        <RoundedBox args={[2.6, 0.3, 0.95]} radius={0.06} smoothness={4} position={[0, 0.25, 0]} material={mats.sofa} />
        {[-0.62, 0.62].map((x) => (
          <RoundedBox key={x} args={[1.2, 0.17, 0.78]} radius={0.07} smoothness={4} position={[x, 0.48, 0.07]} material={mats.sofa} />
        ))}
        <RoundedBox args={[2.6, 0.6, 0.24]} radius={0.1} smoothness={4} position={[0, 0.62, -0.36]} material={mats.sofa} />
        {[-0.62, 0.62].map((x) => (
          <RoundedBox
            key={x}
            args={[1.16, 0.44, 0.18]}
            radius={0.08}
            smoothness={4}
            position={[x, 0.76, -0.2]}
            rotation={[-0.14, 0, 0]}
            material={mats.sofa}
          />
        ))}
        {[-1.18, 1.18].map((x) => (
          <RoundedBox key={x} args={[0.24, 0.5, 0.95]} radius={0.09} smoothness={4} position={[x, 0.5, 0]} material={mats.sofa} />
        ))}
        {[
          [-0.82, 0.14],
          [0.82, -0.14],
        ].map(([x, rz]) => (
          <RoundedBox
            key={x}
            args={[0.42, 0.38, 0.12]}
            radius={0.06}
            smoothness={4}
            position={[x, 0.76, -0.04]}
            rotation={[-0.25, 0, rz]}
            material={mats.accent}
          />
        ))}
      </group>

      {/* Coffee table with styling */}
      <group position={[0.35, 0, 0.3]}>
        <mesh position={[0, 0.17, 0]} material={mats.travertine}>
          <cylinderGeometry args={[0.3, 0.36, 0.34, 48]} />
        </mesh>
        <mesh position={[0, 0.375, 0]} material={mats.marble}>
          <cylinderGeometry args={[0.62, 0.62, 0.07, 64]} />
        </mesh>
        <mesh position={[-0.18, 0.43, 0.08]} material={mats.dark}>
          <boxGeometry args={[0.34, 0.04, 0.26]} />
        </mesh>
        <mesh position={[-0.17, 0.47, 0.07]} rotation={[0, 0.2, 0]} material={mats.accent}>
          <boxGeometry args={[0.3, 0.04, 0.22]} />
        </mesh>
        <mesh position={[0.22, 0.5, -0.12]} rotation={[Math.PI, 0, 0]} material={mats.brass}>
          <sphereGeometry args={[0.13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <mesh position={[0.2, 0.55, 0.22]} material={mats.ceramic}>
          <cylinderGeometry args={[0.05, 0.07, 0.28, 24]} />
        </mesh>
      </group>

      {/* Bouclé armchair */}
      <group position={[2.1, 0, 0.9]} rotation={[0, -Math.PI / 2 - 0.55, 0]}>
        <mesh position={[0, 0.19, 0]} material={mats.boucle}>
          <cylinderGeometry args={[0.44, 0.4, 0.38, 48]} />
        </mesh>
        <mesh position={[0, 0.42, 0.02]} material={mats.boucle}>
          <cylinderGeometry args={[0.37, 0.37, 0.09, 48]} />
        </mesh>
        <mesh position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.boucle}>
          <torusGeometry args={[0.36, 0.13, 20, 48, Math.PI]} />
        </mesh>
      </group>

      {/* Side table + table lamp */}
      <group position={[1.85, 0, -1.95]}>
        <mesh position={[0, 0.28, 0]} material={mats.walnut}>
          <cylinderGeometry args={[0.26, 0.26, 0.56, 40]} />
        </mesh>
        <mesh position={[0, 0.66, 0]} material={mats.ceramic}>
          <sphereGeometry args={[0.1, 24, 16]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} material={mats.bulb}>
          <cylinderGeometry args={[0.13, 0.2, 0.22, 32, 1, true]} />
        </mesh>
        <pointLight ref={tableLight} position={[0, 0.9, 0]} intensity={0} distance={3.2} decay={2} color="#ffc98a" />
      </group>

      {/* Arc floor lamp */}
      <group position={[-2.3, 0, -0.45]}>
        <mesh position={[0, 0.03, 0]} material={mats.dark}>
          <cylinderGeometry args={[0.2, 0.22, 0.06, 40]} />
        </mesh>
        <mesh material={mats.brass}>
          <tubeGeometry args={[lampCurve, 64, 0.018, 8, false]} />
        </mesh>
        <group position={lampEnd}>
          <mesh rotation={[Math.PI, 0, 0]} position={[0, -0.02, 0]} material={mats.shade}>
            <sphereGeometry args={[0.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
          </mesh>
          <mesh position={[0, -0.06, 0]} material={mats.bulb}>
            <sphereGeometry args={[0.07, 16, 16]} />
          </mesh>
          <pointLight ref={lampLight} position={[0, -0.2, 0]} intensity={0} distance={5} decay={1.6} color="#ffc98a" />
        </group>
      </group>

      {/* Olive tree */}
      <group position={[-2.35, 0, -2.35]}>
        <mesh position={[0, 0.28, 0]} material={mats.terracotta}>
          <cylinderGeometry args={[0.3, 0.24, 0.56, 32]} />
        </mesh>
        <mesh position={[0, 0.95, 0]} rotation={[0, 0, 0.06]} material={mats.trunk}>
          <cylinderGeometry args={[0.03, 0.05, 1.3, 8]} />
        </mesh>
        {foliage.map((f, i) => (
          <mesh key={i} position={f.p} material={mats.leaf}>
            <icosahedronGeometry args={[f.r, 0]} />
          </mesh>
        ))}
      </group>

      {/* Floor vase with branches */}
      <group position={[2.55, 0, -2.55]}>
        <mesh position={[0, 0.4, 0]} material={mats.ceramic}>
          <cylinderGeometry args={[0.12, 0.2, 0.8, 32]} />
        </mesh>
        {[-0.25, 0.05, 0.3].map((rz, i) => (
          <mesh key={i} position={[Math.sin(rz) * -0.35, 1.25, 0]} rotation={[0, 0, rz]} material={mats.trunk}>
            <cylinderGeometry args={[0.008, 0.012, 1, 6]} />
          </mesh>
        ))}
      </group>

      {/* Console and artwork on the side wall */}
      <group position={[-2.72, 0, 0.9]}>
        <mesh position={[0, 0.72, 0]} material={mats.walnut}>
          <boxGeometry args={[0.46, 0.06, 1.9]} />
        </mesh>
        <mesh position={[0, 0.48, 0]} material={mats.walnut}>
          <boxGeometry args={[0.42, 0.42, 1.86]} />
        </mesh>
        {[-0.85, 0.85].map((z) => (
          <mesh key={z} position={[0, 0.14, z]} material={mats.brass}>
            <boxGeometry args={[0.36, 0.28, 0.03]} />
          </mesh>
        ))}
        <mesh position={[0.02, 0.92, -0.5]} material={mats.ceramic}>
          <sphereGeometry args={[0.17, 32, 24]} />
        </mesh>
        <mesh position={[0.02, 0.86, 0.45]} material={mats.accent}>
          <cylinderGeometry args={[0.07, 0.11, 0.24, 24]} />
        </mesh>
      </group>
      <group position={[-2.97, 1.95, 0.9]}>
        <mesh material={mats.walnut}>
          <boxGeometry args={[0.05, 1.12, 1.52]} />
        </mesh>
        <mesh position={[0.03, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={mats.art}>
          <planeGeometry args={[1.4, 1]} />
        </mesh>
      </group>

      {/* Hotspots */}
      <Hotspot position={[0.15, 1.25, -1.75]} title="Bespoke Sofa" text={palette.fabric} />
      <Hotspot position={[0.35, 0.75, 0.3]} title="Marble Table" text="Calacatta · Travertine" />
      <Hotspot position={[-2.3 + lampEnd.x, lampEnd.y + 0.35, -0.45 + lampEnd.z]} title="Arc Lamp" text="Brushed Brass" />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Camera: gentle idle tour, free orbit on drag                        */
/* ------------------------------------------------------------------ */

const HOME_AZIMUTH = 0.78;

function CameraRig({ touch }) {
  const controls = useRef(null);
  const lastInteraction = useRef(-10);
  const clock = useThree((s) => s.clock);
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  useFrame((state) => {
    const c = controls.current;
    if (!c || reduce) return;
    const t = state.clock.elapsedTime;
    if (t - lastInteraction.current > 2.5) {
      const target = HOME_AZIMUTH + Math.sin(t * 0.22) * 0.42;
      const current = c.getAzimuthalAngle();
      c.setAzimuthalAngle(current + (target - current) * 0.015);
    }
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enabled={!touch}
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.55}
      target={[0, 0.9, 0]}
      minPolarAngle={0.55}
      maxPolarAngle={1.28}
      minAzimuthAngle={0.02}
      maxAzimuthAngle={1.52}
      onStart={() => (lastInteraction.current = Infinity)}
      onEnd={() => (lastInteraction.current = clock.elapsedTime)}
    />
  );
}

/**
 * Interactive WebGL living room. Built entirely from primitives and procedural
 * textures, so it loads quickly with no 3D model downloads.
 */
export default function RoomScene({ palette, mode, active = true, touch = false }) {
  return (
    <Canvas
      shadows="percentage"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [6.6, 6.2, 6.8], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Room palette={palette} mode={mode} />
      <ContactShadows position={[0, -0.47, 0]} scale={14} blur={2.6} opacity={0.45} far={2} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffe6c4" position={[6, 2, 4]} rotation-y={-Math.PI / 2.5} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={0.6} position={[-6, 2, 4]} rotation-y={Math.PI / 2.5} scale={[6, 3, 1]} />
      </Environment>
      <CameraRig touch={touch} />
    </Canvas>
  );
}
