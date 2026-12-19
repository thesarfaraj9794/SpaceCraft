"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/*
 * A small villa that builds itself. `build` is a ref holding 0-5: each process
 * step owns one unit, and is complete when the value reaches its midpoint
 * (0.5 = consultation, 1.5 = concept, ... 4.5 = handover).
 */

const ease = (b, from, to) => THREE.MathUtils.smootherstep(b, from, to);

const C = {
  plaster: "#efe8dc",
  stone: "#c9b99f",
  timber: "#8a5d3b",
  dark: "#2a2a27",
  gold: "#b89b72",
  grass: "#9aa07a",
  leaf: "#66734d",
};

/** Animates its children in between `from` and `to`, and optionally out again. */
function Part({ build, from, to, out, kind = "rise", position = [0, 0, 0], children }) {
  const ref = useRef(null);
  useFrame(() => {
    const b = build.current;
    const t = ease(b, from, to) * (out ? 1 - ease(b, out[0], out[1]) : 1);
    const g = ref.current;
    g.visible = t > 0.002;
    const s = Math.max(t, 0.001);
    if (kind === "rise") g.scale.set(1, s, 1);
    else if (kind === "grow") g.scale.setScalar(s);
    else if (kind === "spread") g.scale.set(s, 1, s);
    else if (kind === "drop") {
      g.position.y = position[1] + (1 - t) * 2.6;
      g.scale.setScalar(0.6 + 0.4 * s);
    }
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

function Box({ size, position, color, roughness = 0.85, metalness = 0 }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.7, 8]} />
        <meshStandardMaterial color="#6b5440" />
      </mesh>
      {[
        [0, 0.95, 0, 0.36],
        [0.2, 0.78, 0.08, 0.24],
        [-0.18, 0.8, -0.1, 0.26],
      ].map(([x, y, z, r]) => (
        <mesh key={x} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={C.leaf} flatShading roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

/** Glazing that starts to glow at handover. */
function Glass({ size, position, build }) {
  const mat = useRef(null);
  useFrame(() => {
    const lit = ease(build.current, 4, 4.45);
    mat.current.emissiveIntensity = lit * 0.9;
    mat.current.opacity = 0.35 + lit * 0.2;
  });
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        ref={mat}
        color="#9fb4b8"
        emissive="#ffb866"
        emissiveIntensity={0}
        roughness={0.08}
        metalness={0.3}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </mesh>
  );
}

function Ghost({ size, position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={C.gold} transparent opacity={0.1} depthWrite={false} />
      <Edges color="#94754c" />
    </mesh>
  );
}

/** Location pin that hovers over the plot during the consultation. */
function Pin({ build, still }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    if (still) return;
    ref.current.position.y = 1.15 + Math.sin(clock.elapsedTime * 1.8) * 0.1;
    ref.current.rotation.y = clock.elapsedTime * 0.8;
  });
  return (
    <Part build={build} from={-1} to={-0.5} out={[0.75, 1.15]} kind="grow">
      <group ref={ref} position={[0, 1.15, 0]}>
        <mesh position={[0, 0.32, 0]} castShadow>
          <torusGeometry args={[0.28, 0.11, 20, 48]} />
          <meshStandardMaterial color={C.gold} metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.2, 0.6, 32]} />
          <meshStandardMaterial color={C.gold} metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </Part>
  );
}

function Crane({ build, still }) {
  const jib = useRef(null);
  useFrame(({ clock }) => {
    if (!still) jib.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.5 - 0.3;
  });
  return (
    <Part build={build} from={2.7} to={3.1} out={[3.85, 4.2]} position={[-2.65, 0, -1.7]}>
      <Box size={[0.12, 3.6, 0.12]} position={[0, 1.8, 0]} color={C.gold} metalness={0.5} roughness={0.45} />
      <group ref={jib} position={[0, 3.6, 0]}>
        <Box size={[3.7, 0.09, 0.09]} position={[1.25, 0, 0]} color={C.gold} metalness={0.5} roughness={0.45} />
        <Box size={[0.4, 0.28, 0.28]} position={[-0.5, -0.1, 0]} color={C.dark} />
        <Box size={[0.015, 0.4, 0.015]} position={[2.5, -0.2, 0]} color={C.dark} />
        <Box size={[0.4, 0.1, 0.3]} position={[2.5, -0.43, 0]} color={C.timber} />
      </group>
    </Part>
  );
}

const STAKES = [
  [-2.2, 1.45],
  [2.75, 1.45],
  [2.75, -1.4],
  [-2.2, -1.4],
];

function Villa({ target, still }) {
  const build = useRef(0);
  const world = useRef(null);
  const sun = useRef(null);
  const fill = useRef(null);
  const lamps = useRef(null);

  useFrame(({ pointer, scene }, dt) => {
    const step = Math.min(dt, 0.05);
    build.current = still ? target.current : THREE.MathUtils.damp(build.current, target.current, 4.5, step);
    const b = build.current;
    const dusk = ease(b, 4, 4.45);
    const angle = -0.62 + b * 0.14 + (still ? 0 : pointer.x * 0.12);
    world.current.rotation.y = still ? angle : THREE.MathUtils.damp(world.current.rotation.y, angle, 3, step);
    sun.current.intensity = 2.6 - dusk * 2.1;
    fill.current.intensity = 0.7 - dusk * 0.4;
    lamps.current.children.forEach((l) => {
      l.intensity = dusk * 7;
    });
    scene.environmentIntensity = 0.7 - dusk * 0.45;
  });

  const p = { build };
  return (
    <>
      <hemisphereLight ref={fill} args={["#fff7ea", "#9c8a70", 0.7]} />
      <directionalLight
        ref={sun}
        position={[4, 7, 5]}
        color="#fff0d8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.03}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <group ref={world} position={[-0.45, -1.15, 0]}>
        <group ref={lamps}>
          <pointLight position={[0.2, 0.9, 0.3]} color="#ffb866" distance={4} intensity={0} />
          <pointLight position={[1, 2.1, 0.3]} color="#ffb866" distance={4} intensity={0} />
          <pointLight position={[-1.4, 0.6, 2.1]} color="#ffc98a" distance={3} intensity={0} />
        </group>

        {/* 01 Consultation: the empty plot */}
        <mesh position={[0, -0.14, 0]} receiveShadow>
          <cylinderGeometry args={[3.9, 3.75, 0.26, 96]} />
          <meshStandardMaterial color={C.stone} roughness={1} />
        </mesh>
        <mesh receiveShadow>
          <cylinderGeometry args={[3.75, 3.75, 0.05, 96]} />
          <meshStandardMaterial color={C.grass} roughness={1} />
        </mesh>
        <Tree position={[-3, 0, 0.4]} scale={0.9} />
        <Tree position={[2.2, 0, -2.5]} scale={1.15} />
        <Pin {...p} still={still} />
        <Part {...p} from={-1} to={-0.5} out={[2.6, 3]}>
          {STAKES.map(([x, z]) => (
            <Box key={`${x}${z}`} size={[0.05, 0.4, 0.05]} position={[x, 0.2, z]} color={C.timber} />
          ))}
          <Box size={[4.95, 0.015, 0.015]} position={[0.275, 0.33, 1.45]} color={C.gold} />
          <Box size={[4.95, 0.015, 0.015]} position={[0.275, 0.33, -1.4]} color={C.gold} />
          <Box size={[0.015, 0.015, 2.85]} position={[2.75, 0.33, 0.025]} color={C.gold} />
          <Box size={[0.015, 0.015, 2.85]} position={[-2.2, 0.33, 0.025]} color={C.gold} />
        </Part>

        {/* 02 Concept: translucent massing */}
        <Part {...p} from={0.85} to={1.4} out={[3, 3.4]}>
          <Ghost size={[4, 1.3, 2.4]} position={[0, 0.75, 0]} />
          <Ghost size={[3.2, 1.2, 2.3]} position={[1, 2.02, 0.05]} />
        </Part>

        {/* 03 Planning: slab, floor plan and columns */}
        <Part {...p} from={1.75} to={2.1} kind="spread">
          <Box size={[4.5, 0.1, 2.8]} position={[0.1, 0.06, 0]} color="#e3d8c6" />
        </Part>
        <Part {...p} from={2} to={2.4} out={[3.1, 3.4]} kind="spread">
          {[-1.6, -0.8, 0, 0.8, 1.6].map((x) => (
            <Box key={x} size={[0.02, 0.01, 2.7]} position={[x, 0.118, 0]} color={C.gold} />
          ))}
          {[-1, -0.33, 0.33, 1].map((z) => (
            <Box key={z} size={[4.4, 0.01, 0.02]} position={[0.1, 0.118, z]} color={C.gold} />
          ))}
        </Part>
        <Part {...p} from={2.05} to={2.45} position={[0, 0.11, 0]}>
          <Box size={[0.07, 0.35, 1.2]} position={[-0.5, 0.17, -0.55]} color={C.plaster} />
          <Box size={[1.5, 0.35, 0.07]} position={[0.25, 0.17, 0.05]} color={C.plaster} />
          {[-1.9, 0, 1.9].map((x) => (
            <Box key={x} size={[0.09, 1.25, 0.09]} position={[x, 0.62, 1.1]} color={C.dark} />
          ))}
        </Part>

        {/* 04 Execution: walls rise, floors and roofs are lifted in */}
        <Crane {...p} still={still} />
        <Part {...p} from={2.75} to={3.05} position={[0, 0.11, 0]}>
          <Box size={[4, 1.28, 0.1]} position={[0, 0.64, -1.15]} color={C.plaster} />
          <Box size={[0.1, 1.28, 2.3]} position={[-1.95, 0.64, 0]} color={C.stone} />
          <Box size={[0.1, 1.28, 2.3]} position={[1.95, 0.64, 0]} color={C.plaster} />
        </Part>
        <Part {...p} from={2.9} to={3.2} kind="drop" position={[0, 1.44, 0]}>
          <Box size={[4.5, 0.12, 2.8]} position={[0.1, 0, 0.05]} color={C.plaster} />
        </Part>
        <Part {...p} from={3.05} to={3.3} position={[0, 1.5, 0]}>
          <Box size={[3.2, 1.1, 0.1]} position={[1, 0.55, -1.05]} color={C.plaster} />
          <Box size={[0.1, 1.1, 2.2]} position={[-0.55, 0.55, 0.05]} color={C.plaster} />
          <Box size={[0.1, 1.1, 2.2]} position={[2.55, 0.55, 0.05]} color={C.plaster} />
        </Part>
        <Part {...p} from={3.15} to={3.4} kind="drop" position={[1, 2.66, 0.05]}>
          <Box size={[3.6, 0.12, 2.7]} position={[0, 0, 0]} color={C.dark} />
        </Part>
        <Part {...p} from={3.2} to={3.45} position={[0, 0.11, 0]}>
          <Glass {...p} size={[3.8, 1.26, 0.03]} position={[0, 0.63, 1.12]} />
          <Glass {...p} size={[1.9, 1.08, 0.03]} position={[1.6, 1.94, 1.12]} />
          {Array.from({ length: 11 }, (_, i) => (
            <Box key={i} size={[0.05, 1.1, 0.07]} position={[-0.48 + i * 0.105, 1.94, 1.16]} color={C.timber} />
          ))}
          <Box size={[0.04, 1.1, 0.05]} position={[1.6, 1.94, 1.14]} color={C.dark} />
        </Part>

        {/* 05 Handover: pool, terrace, furniture and planting */}
        <Part {...p} from={3.8} to={4.15} kind="spread" position={[-0.4, 0, 2.2]}>
          <Box size={[3.6, 0.08, 1.4]} position={[0, 0.03, 0]} color="#e9dfcf" />
          <mesh position={[0.3, 0.075, 0.1]}>
            <boxGeometry args={[2.5, 0.02, 0.85]} />
            <meshStandardMaterial color="#4e9aa0" emissive="#2c7d86" emissiveIntensity={0.45} roughness={0.08} metalness={0.2} />
          </mesh>
        </Part>
        <Part {...p} from={4} to={4.3} kind="grow" position={[0.9, 0.12, 0.55]}>
          <Box size={[1, 0.2, 0.4]} position={[0, 0.14, 0]} color="#b2643e" />
          <Box size={[1, 0.32, 0.1]} position={[0, 0.28, -0.18]} color="#b2643e" />
        </Part>
        <Part {...p} from={4} to={4.35} kind="grow" position={[2.9, 0, 1.3]}>
          <Tree position={[0, 0, 0]} scale={1.1} />
        </Part>
        <Part {...p} from={4.05} to={4.4} kind="grow" position={[-2.7, 0, 1.7]}>
          <Tree position={[0, 0, 0]} scale={0.75} />
        </Part>
      </group>
    </>
  );
}

/** `target` is a ref with the build value to ease toward; `still` disables ambient motion. */
export default function HouseScene({ target, active, still }) {
  return (
    <Canvas
      shadows="percentage"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 4.6, 12.2], fov: 30 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.15, 0)}
    >
      <Villa target={target} still={still} />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer intensity={1.2} color="#ffe6c4" position={[6, 2, 5]} rotation-y={-2.4} scale={[6, 3, 1]} />
      </Environment>
    </Canvas>
  );
}
