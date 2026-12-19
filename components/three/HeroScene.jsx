"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import HeroSlides from "./HeroSlides";

const COUNT = 200;

// Seeded random keeps the dust field pure and identical between renders.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Soft round sprite so points render as glowing motes instead of squares. */
function useDotTexture() {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,240,215,0.55)");
    g.addColorStop(1, "rgba(255,240,215,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

function Dust() {
  const points = useRef(null);
  const texture = useDotTexture();

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const speeds = new Float32Array(COUNT);
    const random = seeded(11);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (random() - 0.5) * 16;
      positions[i * 3 + 1] = (random() - 0.5) * 10;
      positions[i * 3 + 2] = (random() - 0.5) * 8;
      speeds[i] = 0.05 + random() * 0.15;
    }
    return { positions, speeds };
  }, []);

  useFrame((state, delta) => {
    const geo = points.current.geometry;
    const arr = geo.attributes.position.array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      arr[i3 + 1] += speeds[i] * delta;
      arr[i3] += Math.sin(t * 0.3 + i) * 0.0015;
      if (arr[i3 + 1] > 5) arr[i3 + 1] = -5;
    }
    geo.attributes.position.needsUpdate = true;

    // Camera drifts toward the pointer for a parallax sense of depth.
    const { pointer, camera } = state;
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.03;
    camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        size={0.075}
        sizeAttenuation
        transparent
        depthWrite={false}
        color="#e9d3ad"
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Hero backdrop in WebGL: the liquid photo slideshow with golden dust drifting in front of it. */
export default function HeroScene({ sources, index, active, still }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      // Measure layout size: GSAP moves and scales the hero around the canvas.
      resize={{ offsetSize: true }}
      eventSource={document.body}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <HeroSlides sources={sources} index={index} still={still} />
      {!still && <Dust />}
    </Canvas>
  );
}
