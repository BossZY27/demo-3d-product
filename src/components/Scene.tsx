'use client';
import React, { Suspense, forwardRef } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { ProductModel } from './ProductModel';

export const Scene = forwardRef<HTMLCanvasElement, {}>((props, ref) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        ref={ref}
        shadows
        camera={{ position: [4, 3, 5], fov: 45 }}
        gl={{ 
          preserveDrawingBuffer: true, 
          antialias: true, 
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25
        }}
      >
        {/* We use alpha: true above and don't attach background color to canvas for transparent PNG export */}
        
        {/* Softer, neutral Ambient fill */}
        <ambientLight intensity={0.4} />
        
        {/* Key Light (Pure white studio lamp from top-right) */}
        <directionalLight 
          castShadow 
          position={[6, 8, 4]} 
          intensity={2.2} 
          color="#ffffff"
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />
        
        {/* Soft Fill Light (Pure white from opposite side, balances shadows) */}
        <spotLight 
          position={[-6, 4, 3]} 
          intensity={1.2} 
          color="#ffffff" 
          angle={0.6} 
          penumbra={1} 
          castShadow 
        />

        {/* Rim Backlight (Pure white rim lighting from behind-top) */}
        <directionalLight 
          position={[0, 6, -8]} 
          intensity={2.5} 
          color="#ffffff" 
        />

        <Suspense fallback={null}>
          <ProductModel />
          <Environment preset="warehouse" environmentIntensity={1.5} />
          <ContactShadows position={[0, -1.02, 0]} opacity={0.7} scale={10} blur={2.5} far={4} color="#000000" />
        </Suspense>

        <OrbitControls 
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
});

Scene.displayName = 'Scene';
