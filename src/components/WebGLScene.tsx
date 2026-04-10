"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Ribbon({ color, speed, radius, yOffset }: { color: string; speed: number; radius: number; yOffset: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        return new THREE.Vector3(
          Math.cos(angle) * radius + (Math.random() - 0.5) * 1.5,
          yOffset + (Math.random() - 0.5) * 2,
          Math.sin(angle) * radius * 0.6 + (Math.random() - 0.5) * 1,
        );
      }),
      true,
    );
    return new THREE.TubeGeometry(curve, 80, 0.015, 6, true);
  }, [radius, yOffset]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * speed;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * speed * 0.5) * 0.1;
  });

  return (
    <mesh ref={ref} geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0.15} />
    </mesh>
  );
}

function FloatingDots() {
  const ref = useRef<THREE.Points>(null);
  const count = 800;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = 2 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = r * Math.cos(phi);
      const t = Math.random();
      col[i3] = 0.15 * (1 - t) + 0.28 * t;
      col[i3 + 1] = 0.7 * (1 - t) + 0.83 * t;
      col[i3 + 2] = 0.03 * (1 - t) + 0.44 * t;
    }
    return [pos, col];
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useFrame(({ clock, mouse }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.03 + mouse.x * 0.08;
    ref.current.rotation.x = Math.sin(t * 0.02) * 0.05 + mouse.y * 0.04;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.018} vertexColors transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function GlowOrb() {
  const ref = useRef<THREE.Mesh>(null);
  const shader = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color("#1a5c00") },
      uColor2: { value: new THREE.Color("#48d308") },
      uColor3: { value: new THREE.Color("#2ecc71") },
    },
    vertexShader: `
      varying vec3 vPos; varying vec3 vNorm; uniform float uTime;
      void main() {
        vPos = position; vNorm = normal;
        vec3 p = position;
        p += normal * (sin(p.x * 3.0 + uTime * 0.4) * 0.12 + cos(p.y * 2.5 + uTime * 0.3) * 0.08);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      varying vec3 vPos; varying vec3 vNorm;
      uniform vec3 uColor1, uColor2, uColor3; uniform float uTime;
      void main() {
        float t = (vPos.y + 2.0) / 4.0;
        vec3 col = mix(uColor1, uColor2, smoothstep(0.0, 0.5, t));
        col = mix(col, uColor3, smoothstep(0.4, 1.0, t));
        float fresnel = pow(1.0 - abs(dot(vNorm, vec3(0.0, 0.0, 1.0))), 3.0);
        float pulse = 0.04 + sin(uTime * 0.8) * 0.015;
        gl_FragColor = vec4(col, pulse + fresnel * 0.12);
      }`,
  }), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value = clock.getElapsedTime();
    ref.current.rotation.y = clock.getElapsedTime() * 0.08;
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.05) * 0.1;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2, 48]} />
      <shaderMaterial attach="material" args={[shader]} transparent depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function WebGLScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <GlowOrb />
      <FloatingDots />
      <Ribbon color="#48d308" speed={0.06} radius={3.5} yOffset={0.5} />
      <Ribbon color="#2ecc71" speed={-0.04} radius={4} yOffset={-0.3} />
      <Ribbon color="#1abc9c" speed={0.05} radius={3} yOffset={0.8} />
    </Canvas>
  );
}
