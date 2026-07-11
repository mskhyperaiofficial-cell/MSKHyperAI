/* eslint-disable react/no-unknown-property */
import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* A single floating neon shape that wobbles and drifts */
function FloatingShape({ geometry, position, color, speed = 1, scale = 1, distort = 0 }) {
  const mesh = useRef();
  const basePos = useMemo(() => new THREE.Vector3(...position), [position]);
  // capture original vertex positions for wobble
  const original = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.15 * speed;
      mesh.current.rotation.y = t * 0.2 * speed;
      mesh.current.position.y = basePos.y + Math.sin(t * speed) * 0.4;
      mesh.current.position.x = basePos.x + Math.cos(t * speed * 0.6) * 0.2;

      // gentle vertex wobble for a "liquid" look
      if (distort > 0) {
        const geo = mesh.current.geometry;
        const pos = geo.attributes.position;
        if (!original.current) {
          original.current = pos.array.slice(0);
        }
        const arr = pos.array;
        for (let i = 0; i < arr.length; i += 3) {
          const ox = original.current[i];
          const oy = original.current[i + 1];
          const oz = original.current[i + 2];
          const n =
            Math.sin(ox * 2 + t * speed) *
            Math.cos(oy * 2 + t * speed) *
            distort;
          const len = Math.sqrt(ox * ox + oy * oy + oz * oz) || 1;
          arr[i] = ox + (ox / len) * n;
          arr[i + 1] = oy + (oy / len) * n;
          arr[i + 2] = oz + (oz / len) * n;
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      }
    }
  });

  return (
    <mesh ref={mesh} position={position} scale={scale} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.35}
        metalness={0.9}
        roughness={0.15}
        wireframe={false}
      />
    </mesh>
  );
}

/* Wireframe accent shape */
function WireShape({ geometry, position, color, speed = 1, scale = 1 }) {
  const mesh = useRef();
  const basePos = useMemo(() => new THREE.Vector3(...position), [position]);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = -t * 0.25 * speed;
      mesh.current.rotation.z = t * 0.2 * speed;
      mesh.current.position.y = basePos.y + Math.cos(t * speed) * 0.5;
    }
  });
  return (
    <mesh ref={mesh} position={position} scale={scale} geometry={geometry}>
      <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
    </mesh>
  );
}

/* Group that follows the mouse for parallax depth */
function ParallaxGroup({ children }) {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      const targetX = state.pointer.x * 0.4;
      const targetY = state.pointer.y * 0.3;
      group.current.rotation.y += (targetX - group.current.rotation.y) * 0.05;
      group.current.rotation.x += (-targetY - group.current.rotation.x) * 0.05;
    }
  });
  return <group ref={group}>{children}</group>;
}

function SceneContent() {
  const icosa = useMemo(() => new THREE.IcosahedronGeometry(1.4, 12), []);
  const torus = useMemo(() => new THREE.TorusGeometry(0.9, 0.28, 24, 90), []);
  const octa = useMemo(() => new THREE.OctahedronGeometry(0.8, 0), []);
  const dodeca = useMemo(() => new THREE.DodecahedronGeometry(0.7, 0), []);
  const icoWire = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={80} color="#00F0FF" />
      <pointLight position={[-6, -3, 2]} intensity={70} color="#FF007F" />
      <pointLight position={[0, 4, -4]} intensity={60} color="#8A2BE2" />
      <spotLight position={[0, 0, 6]} intensity={40} color="#ffffff" angle={0.6} />

      <ParallaxGroup>
        {/* central liquid orb */}
        <FloatingShape
          geometry={icosa}
          position={[0, 0, 0]}
          color="#8A2BE2"
          speed={0.6}
          scale={1.1}
          distort={0.18}
        />
        <FloatingShape geometry={torus} position={[-3.2, 1.3, -1]} color="#00F0FF" speed={0.9} scale={0.9} />
        <FloatingShape geometry={octa} position={[3.4, -1.4, -1]} color="#FF007F" speed={1.1} scale={1.1} />
        <FloatingShape geometry={dodeca} position={[3, 1.8, -2]} color="#00F0FF" speed={0.8} scale={0.8} />
        <FloatingShape geometry={octa} position={[-3.6, -1.6, -2]} color="#8A2BE2" speed={1.2} scale={0.7} />
        <WireShape geometry={icoWire} position={[-2, 2.2, 0.5]} color="#00F0FF" speed={0.7} scale={0.8} />
        <WireShape geometry={icoWire} position={[2.4, -2.2, 0.5]} color="#FF007F" speed={0.9} scale={1.1} />
      </ParallaxGroup>
    </>
  );
}

export const HeroScene = () => {
  return (
    <div
      className="absolute inset-0 h-full w-full"
      data-testid="hero-3d-scene"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
