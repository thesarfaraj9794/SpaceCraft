"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const Brass = () => <meshStandardMaterial color="#c9a262" metalness={1} roughness={0.22} />;
const Ivory = () => <meshStandardMaterial color="#efe6d8" roughness={0.6} />;
const Walnut = () => <meshStandardMaterial color="#70482f" roughness={0.5} />;

/** Bespoke: a lounge chair. */
function Chair() {
  return (
    <group position={[0, -0.15, 0]}>
      <RoundedBox args={[1.5, 0.26, 1.3]} radius={0.1}>
        <Ivory />
      </RoundedBox>
      <RoundedBox args={[1.5, 1.15, 0.24]} radius={0.1} position={[0, 0.6, -0.62]} rotation={[-0.25, 0, 0]}>
        <Ivory />
      </RoundedBox>
      {[-0.86, 0.86].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <RoundedBox args={[0.11, 0.09, 1.45]} radius={0.04} position={[0, 0.45, 0]}>
            <Walnut />
          </RoundedBox>
          {[-0.6, 0.6].map((z) => (
            <mesh key={z} position={[0, -0.2, z]}>
              <cylinderGeometry args={[0.045, 0.03, 1.3, 16]} />
              <Walnut />
            </mesh>
          ))}
        </group>
      ))}
      <RoundedBox args={[0.65, 0.4, 0.17]} radius={0.08} position={[0.2, 0.36, -0.36]} rotation={[-0.3, 0, 0.12]}>
        <meshStandardMaterial color="#b2643e" roughness={0.9} />
      </RoundedBox>
    </group>
  );
}

/** Materials: a cut gem. */
function GemStone() {
  return (
    <group rotation={[0.25, 0, 0.12]}>
      <mesh position={[0, 0.47, 0]}>
        <cylinderGeometry args={[0.65, 1.15, 0.42, 8]} />
        <meshStandardMaterial color="#f0d6a4" metalness={0.45} roughness={0.15} flatShading />
      </mesh>
      <mesh position={[0, -0.48, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1.15, 1.48, 8]} />
        <meshStandardMaterial color="#dcb273" metalness={0.45} roughness={0.15} flatShading />
      </mesh>
    </group>
  );
}

/** Experience: a gimbal compass. */
function GimbalCompass() {
  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh>
        <torusGeometry args={[1.25, 0.05, 20, 96]} />
        <Brass />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.06, 0.035, 20, 96]} />
        <Brass />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.035, 20, 96]} />
        <Brass />
      </mesh>
      <mesh position={[0, 0.42, 0]} scale={[1, 1, 0.35]}>
        <coneGeometry args={[0.16, 0.84, 4]} />
        <meshStandardMaterial color="#b2643e" roughness={0.4} flatShading />
      </mesh>
      <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]} scale={[1, 1, 0.35]}>
        <coneGeometry args={[0.16, 0.84, 4]} />
        <meshStandardMaterial color="#efe6d8" roughness={0.4} flatShading />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.11, 24, 24]} />
        <Brass />
      </mesh>
    </group>
  );
}

/** Detail: a loupe. */
function Loupe() {
  return (
    <group rotation={[0, 0, 0.7]} position={[-0.35, 0.35, 0]} scale={0.85}>
      <mesh>
        <torusGeometry args={[0.85, 0.09, 24, 96]} />
        <Brass />
      </mesh>
      <mesh scale={[1, 1, 0.2]}>
        <sphereGeometry args={[0.82, 48, 32]} />
        <meshStandardMaterial color="#dfeaea" metalness={0.4} roughness={0.04} transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.25, 24]} />
        <Brass />
      </mesh>
      <mesh position={[0, -1.6, 0]}>
        <capsuleGeometry args={[0.12, 0.85, 12, 24]} />
        <Walnut />
      </mesh>
    </group>
  );
}

function Bubble({ position, flip, children }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.5, 0.92, 0.28]} radius={0.13} smoothness={5}>
        {children}
      </RoundedBox>
      <mesh position={[flip ? 0.42 : -0.42, -0.52, 0]} rotation={[Math.PI, 0, 0]} scale={[1, 1, 0.6]}>
        <coneGeometry args={[0.17, 0.4, 4]} />
        {children}
      </mesh>
    </group>
  );
}

/** Communication: two speech bubbles. */
function Bubbles() {
  return (
    <group>
      <Bubble position={[-0.38, 0.5, -0.2]}>
        <Brass />
      </Bubble>
      <Bubble position={[0.4, -0.35, 0.28]} flip>
        <Ivory />
      </Bubble>
      {[-0.32, 0, 0.32].map((x) => (
        <mesh key={x} position={[0.4 + x, -0.35, 0.44]}>
          <sphereGeometry args={[0.08, 20, 20]} />
          <Brass />
        </mesh>
      ))}
    </group>
  );
}

/** Support: two interlocked rings. */
function Rings() {
  return (
    <group rotation={[0.2, 0, 0.3]}>
      <mesh position={[-0.46, 0, 0]}>
        <torusGeometry args={[0.8, 0.15, 32, 96]} />
        <Brass />
      </mesh>
      <mesh position={[0.46, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.15, 32, 96]} />
        <Ivory />
      </mesh>
    </group>
  );
}

// Keyed by the `icon` values in data/content.js.
const objects = { pen: Chair, gem: GemStone, compass: GimbalCompass, eye: Loupe, messages: Bubbles, handshake: Rings };

/** Turns in when it becomes the active object, and out when it is replaced. */
function Slot({ on, still, children }) {
  const ref = useRef(null);
  const show = useRef(0);
  useFrame(({ clock, pointer }, dt) => {
    const step = Math.min(dt, 0.05);
    show.current = still ? Number(on) : THREE.MathUtils.damp(show.current, on ? 1 : 0, on ? 4.5 : 9, step);
    const s = show.current;
    const g = ref.current;
    g.visible = s > 0.01;
    if (!g.visible) return;
    const t = still ? 0 : clock.elapsedTime;
    g.scale.setScalar(s);
    g.rotation.y = -0.5 + Math.sin(t * 0.45) * 0.55 + (1 - s) * (on ? -3 : 3) + (still ? 0 : pointer.x * 0.5);
    g.rotation.x = still ? 0 : -pointer.y * 0.25;
    g.position.y = Math.sin(t * 1.1) * 0.07;
  });
  return <group ref={ref}>{children}</group>;
}

/** One sculptural object per reason; `activeKey` is the item's icon key. */
export default function CraftScene({ activeKey, active, still }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.6]} camera={{ position: [0, 0.7, 6.4], fov: 34 }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={2} color="#fff0d8" />
      <pointLight position={[-3, 1, 2]} intensity={10} color="#d99a55" />
      {Object.entries(objects).map(([key, Shape]) => (
        <Slot key={key} on={key === activeKey} still={still}>
          <Shape />
        </Slot>
      ))}
      <ContactShadows position={[0, -1.55, 0]} scale={7} blur={2.4} opacity={0.6} far={3} resolution={256} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={3} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer intensity={2.5} color="#ffdcae" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 5, 1]} />
        <Lightformer intensity={1.5} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[2, 5, 1]} />
        <Lightformer intensity={0.8} position={[0, 0, 6]} rotation-y={Math.PI} scale={[6, 1, 1]} />
      </Environment>
    </Canvas>
  );
}
