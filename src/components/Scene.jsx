import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Stars, TorusKnot, useScroll, ScrollControls } from '@react-three/drei';
import * as THREE from 'three';

// Generative Abstract 3D Hero Object
const AbstractConstruct = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    // Subtle continuous rotation
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={[2, 0, -2]}>
        <torusKnotGeometry args={[1.5, 0.4, 256, 64]} />
        <meshPhysicalMaterial 
          color="#00F3FF" 
          emissive="#004455"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
          wireframe={true}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
};

// Background Particle System mapped to scroll
const ScrollParticles = () => {
  const particlesRef = useRef();
  // We can't use useScroll here easily unless we wrap Canvas in ScrollControls, 
  // but we are using native browser scrolling for GSAP.
  // Instead, we will map window.scrollY to rotation dynamically.

  useFrame(() => {
    if (particlesRef.current) {
      const scrollY = window.scrollY;
      // Parallax effect on particles based on raw scroll
      particlesRef.current.rotation.y = scrollY * 0.001;
      particlesRef.current.position.y = scrollY * 0.005;
    }
  });

  return (
    <group ref={particlesRef}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
};

const AmbientLighting = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#9D4EDD" />
      <pointLight position={[-10, -10, -5]} intensity={2} color="#00F3FF" />
    </>
  );
};

export const Scene = () => {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#05070D']} />
        <AmbientLighting />
        <ScrollParticles />
        <AbstractConstruct />
        
        {/* Subtle environment reflection mapping */}
        <Environment preset="night" />
        
        {/* Add post-processing here if needed via @react-three/postprocessing, 
            but for performance and simplicity in this iteration, we keep it raw */}
      </Canvas>
    </div>
  );
};

export default Scene;
