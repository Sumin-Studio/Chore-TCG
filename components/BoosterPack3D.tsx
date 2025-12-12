import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Fix for TypeScript not recognizing R3F elements in JSX.IntrinsicElements
// Augment 'react' module which is often where JSX is defined in newer setups
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      spotLight: any;
      group: any;
      mesh: any;
      cylinderGeometry: any;
      boxGeometry: any;
      planeGeometry: any;
      meshBasicMaterial: any;
      circleGeometry: any;
      primitive: any;
    }
  }
}

// Also augment global JSX namespace for older setups or specific configs
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      spotLight: any;
      group: any;
      mesh: any;
      cylinderGeometry: any;
      boxGeometry: any;
      planeGeometry: any;
      meshBasicMaterial: any;
      circleGeometry: any;
      primitive: any;
    }
  }
}

const PACK_COLORS = {
  body: "#7c3aed",      // Violet
  highlight: "#e879f9", // Pink reflection
  graphicGreen: "#bef264", // Lime
  graphicBlack: "#000000",
  graphicCyan: "#22d3ee",
};

// Generate a procedural texture for the crimped edges (horizontal lines)
const useCrimpTexture = () => {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    if (context) {
      context.fillStyle = '#808080'; // Neutral grey base
      context.fillRect(0, 0, 64, 64);
      
      // Draw horizontal lines for ridges
      context.fillStyle = '#ffffff'; // High points
      for (let i = 0; i < 64; i += 4) {
        context.fillRect(0, i, 64, 2);
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);
};

// Generate a subtle noise texture for the foil body wrinkles
const useFoilTexture = () => {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    if (context) {
      context.fillStyle = '#808080';
      context.fillRect(0, 0, 512, 512);
      
      // Add random noise
      for (let i = 0; i < 2000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const w = Math.random() * 50;
        const h = Math.random() * 2;
        const color = Math.random() > 0.5 ? '#a0a0a0' : '#606060';
        context.fillStyle = color;
        context.fillRect(x, y, w, h);
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);
};

const PackGeometry = ({ onRip }: { onRip: () => void }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHover] = useState(false);
  const [ripping, setRipping] = useState(false);
  
  const crimpTexture = useCrimpTexture();
  const foilTexture = useFoilTexture();

  useFrame((state) => {
    if (!groupRef.current) return;

    if (ripping) {
      // Rip Animation: Shake and Shrink
      const t = state.clock.getElapsedTime() * 40;
      groupRef.current.rotation.z = Math.sin(t) * 0.15;
      groupRef.current.rotation.x = Math.cos(t * 0.9) * 0.1;
      
      const currentScale = groupRef.current.scale.x;
      if (currentScale > 0.01) {
        groupRef.current.scale.multiplyScalar(0.92);
      }
    } else {
      // Idle Animation: Floating
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.15;
      groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.05;
    }
  });

  const handleClick = () => {
    if (ripping) return;
    setRipping(true);
    setTimeout(onRip, 800);
  };

  // Materials
  const foilMaterial = new THREE.MeshPhysicalMaterial({
    color: PACK_COLORS.body,
    metalness: 1.0,
    roughness: 0.4,
    bumpMap: foilTexture,
    bumpScale: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide,
  });

  const crimpMaterial = new THREE.MeshPhysicalMaterial({
    color: PACK_COLORS.body,
    metalness: 0.9,
    roughness: 0.5,
    bumpMap: crimpTexture,
    bumpScale: 0.1,
    side: THREE.DoubleSide,
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group 
        ref={groupRef} 
        onClick={handleClick}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.05 : 1}
      >
        {/* === MAIN BODY (Pillow Shape) === */}
        {/* We use a Cylinder scaled on Z to make it flat but rounded */}
        <mesh position={[0, 0, 0]} scale={[1.5, 1, 0.2]}>
          <cylinderGeometry args={[1, 1, 4.2, 64, 1, true]} />
          <primitive object={foilMaterial} attach="material" />
        </mesh>

        {/* === TOP CRIMP === */}
        <mesh position={[0, 2.3, 0]}>
          <boxGeometry args={[3.2, 0.5, 0.05]} />
          <primitive object={crimpMaterial} attach="material" />
        </mesh>

        {/* === BOTTOM CRIMP === */}
        <mesh position={[0, -2.3, 0]}>
          <boxGeometry args={[3.2, 0.5, 0.05]} />
          <primitive object={crimpMaterial} attach="material" />
        </mesh>

        {/* === GRAPHICS / LABEL === */}
        <group position={[0, 0, 0.21]}>
             {/* Lime Rectangle */}
             <mesh position={[0, 0.5, 0]}>
                 <planeGeometry args={[2.8, 1.2]} />
                 <meshBasicMaterial color={PACK_COLORS.graphicGreen} />
             </mesh>
             
             {/* Black Bar */}
             <mesh position={[0, -0.2, 0.01]}>
                 <planeGeometry args={[2.2, 0.4]} />
                 <meshBasicMaterial color={PACK_COLORS.graphicBlack} />
             </mesh>

             {/* Cyan Circle */}
             <mesh position={[0, -0.9, 0.01]}>
                 <circleGeometry args={[0.6, 32]} />
                 <meshBasicMaterial color={PACK_COLORS.graphicCyan} />
             </mesh>
        </group>
      </group>
    </Float>
  );
};

interface BoosterPack3DProps {
  onRip: () => void;
}

const BoosterPack3D: React.FC<BoosterPack3DProps> = ({ onRip }) => {
  return (
    <div className="w-full h-full cursor-pointer touch-none">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.5} />
        
        {/* Dramatic Lighting for Foil */}
        <spotLight position={[5, 5, 5]} angle={0.5} penumbra={1} intensity={200} castShadow />
        <spotLight position={[-5, -5, 5]} angle={0.5} penumbra={1} intensity={100} color={PACK_COLORS.highlight} />
        <pointLight position={[0, 0, 3]} intensity={50} />

        <PackGeometry onRip={onRip} />
        
        <Sparkles 
            count={50} 
            scale={5} 
            size={2} 
            speed={0.4} 
            opacity={0.5} 
            color="#ffffaa" 
        />
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
};

export default BoosterPack3D;