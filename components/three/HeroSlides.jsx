"use client";

import { useEffect, useMemo, useRef } from "react";
import { getImageProps } from "next/image";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const TRANSITION_S = 1.7;
// Matches the resting scale of the DOM photograph beneath, so the hand-over is invisible.
const REST_ZOOM = 1.06;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uFrom;
  uniform sampler2D uTo;
  uniform float uFromRatio;
  uniform float uToRatio;
  uniform float uFromZoom;
  uniform float uToZoom;
  uniform float uRatio;
  uniform float uProgress;
  uniform float uTime;
  uniform float uRipple;
  uniform float uAlpha;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // Same framing as CSS object-fit: cover.
  vec2 cover(vec2 uv, float ratio, float zoom) {
    vec2 s = uRatio > ratio ? vec2(1.0, ratio / uRatio) : vec2(uRatio / ratio, 1.0);
    return (uv - 0.5) * s / zoom + 0.5;
  }

  void main() {
    vec2 uv = vUv;

    // Water-like ripple that follows the pointer while it moves.
    vec2 d = (uv - uPointer) * vec2(uRatio, 1.0);
    float dist = length(d);
    uv += d / max(dist, 0.001) * sin(dist * 34.0 - uTime * 5.0) * exp(-dist * 6.0) * 0.009 * uRipple;

    // Liquid wipe with a soft, noisy edge.
    float n = noise(vUv * 3.0 + 4.0) * 0.65 + noise(vUv * 8.0) * 0.35;
    float edge = vUv.x * 0.55 + n * 0.45;
    float m = smoothstep(edge, edge + 0.3, uProgress * 1.3);
    vec2 push = vec2(0.14, (n - 0.5) * 0.12);

    vec3 a = texture2D(uFrom, cover(uv + push * m, uFromRatio, uFromZoom)).rgb;
    vec3 b = texture2D(uTo, cover(uv - push * (1.0 - m), uToRatio, uToZoom)).rgb;
    vec3 color = mix(a, b, m) + vec3(0.72, 0.58, 0.38) * m * (1.0 - m) * 0.6;

    // Colours stay in sRGB from texture to screen.
    gl_FragColor = vec4(color, uAlpha);
  }
`;

/** Optimised, same-origin URL for a slide, sized for this screen. */
function textureUrl(src) {
  const width = window.innerWidth < 768 ? 1080 : 1920;
  const { props } = getImageProps({ src, alt: "", width, height: Math.round(width / 1.5) });
  return props.srcSet.split(" ")[0];
}

/** Full-screen photo slideshow with a liquid shader transition. `index` picks the slide. */
export default function HeroSlides({ sources, index, still }) {
  const material = useRef(null);
  const textures = useRef([]);
  const slide = useRef({ from: 0, to: 0, progress: 1, age: 0, fromAge: 0 });
  const ripple = useRef({ x: 0, y: 0, power: 0 });

  const uniforms = useMemo(
    () => ({
      uFrom: { value: null },
      uTo: { value: null },
      uFromRatio: { value: 1.5 },
      uToRatio: { value: 1.5 },
      uFromZoom: { value: REST_ZOOM },
      uToZoom: { value: REST_ZOOM },
      uRatio: { value: 1.6 },
      uProgress: { value: 1 },
      uTime: { value: 0 },
      uRipple: { value: 0 },
      uAlpha: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  // Load the current slide and the one after it; the rest follow as they are needed.
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    [index, (index + 1) % sources.length].forEach((i) => {
      if (textures.current[i]) return;
      textures.current[i] = { ready: false };
      loader.load(
        textureUrl(sources[i]),
        (map) => {
          map.generateMipmaps = false;
          map.minFilter = THREE.LinearFilter;
          map.wrapS = map.wrapT = THREE.MirroredRepeatWrapping;
          textures.current[i] = { ready: true, map, ratio: map.image.width / map.image.height };
        },
        undefined,
        () => {
          textures.current[i] = null;
        }
      );
    });
  }, [index, sources]);

  useEffect(() => {
    const all = textures.current;
    return () => all.forEach((t) => t?.map?.dispose());
  }, []);

  useFrame(({ pointer, size }, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = slide.current;
    const u = material.current.uniforms;

    if (s.progress >= 1 && index !== s.to && textures.current[index]?.ready) {
      Object.assign(s, { from: s.to, to: index, progress: 0, fromAge: s.age, age: 0 });
    }
    s.progress = still ? 1 : Math.min(1, s.progress + dt / TRANSITION_S);
    if (!still) {
      s.age += dt;
      s.fromAge += dt;
    }

    const to = textures.current[s.to];
    const from = textures.current[s.from] ?? to;
    if (!to?.ready || !from?.ready) return;

    u.uTo.value = to.map;
    u.uToRatio.value = to.ratio;
    u.uFrom.value = from.map;
    u.uFromRatio.value = from.ratio;
    // Slow push-in that never quite stops.
    u.uToZoom.value = REST_ZOOM + 0.1 * (1 - Math.exp(-s.age / 9));
    u.uFromZoom.value = REST_ZOOM + 0.1 * (1 - Math.exp(-s.fromAge / 9));
    const p = s.progress;
    u.uProgress.value = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    u.uRatio.value = size.width / size.height;
    u.uTime.value += dt;
    u.uAlpha.value = Math.min(1, u.uAlpha.value + dt * 2);

    const r = ripple.current;
    const speed = Math.hypot(pointer.x - r.x, pointer.y - r.y);
    r.x = pointer.x;
    r.y = pointer.y;
    r.power = still ? 0 : Math.min(1, r.power * Math.exp(-dt * 1.8) + speed * 1.5);
    u.uRipple.value = r.power;
    u.uPointer.value.lerp({ x: pointer.x / 2 + 0.5, y: pointer.y / 2 + 0.5 }, 1 - Math.exp(-dt * 7));
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
