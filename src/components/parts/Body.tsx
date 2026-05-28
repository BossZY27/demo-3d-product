import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useConfig } from '@/store/ConfiguratorContext';
import { getMaterialProps } from './Materials';

export const Body = () => {
  const { config } = useConfig();
  const materialProps = getMaterialProps(config.bodyMaterial, config.bodyColor);
  const isKettle = config.productType === 'kettle';

  // Kettle curve profile (radius vs height)
  const kettlePoints = useMemo(() => {
    return [
      new THREE.Vector2(0, -0.9),
      new THREE.Vector2(1.2, -0.9),
      new THREE.Vector2(1.38, -0.85),
      new THREE.Vector2(1.5, -0.6),
      new THREE.Vector2(1.55, -0.2),
      new THREE.Vector2(1.5, 0.2),
      new THREE.Vector2(1.3, 0.5),
      new THREE.Vector2(1.05, 0.75),
      new THREE.Vector2(0.95, 0.85),
      new THREE.Vector2(0.95, 1.05),
      new THREE.Vector2(1.0, 1.08),
    ];
  }, []);

  // Pot curve profile (radius vs height)
  const potPoints = useMemo(() => {
    return [
      new THREE.Vector2(0, -1.0),
      new THREE.Vector2(1.35, -1.0),
      new THREE.Vector2(1.42, -0.92),
      new THREE.Vector2(1.45, -0.8),
      new THREE.Vector2(1.46, -0.3),
      new THREE.Vector2(1.46, 0.3),
      new THREE.Vector2(1.45, 0.8),
      new THREE.Vector2(1.48, 0.95),
      new THREE.Vector2(1.52, 1.0),
      new THREE.Vector2(1.5, 1.03),
    ];
  }, []);

  return (
    <group>
      {/* Main Lathed Body */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[isKettle ? kettlePoints : potPoints, 64]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
      
      {/* Bottom Induction Plate / Heat Diffuser Cap */}
      <mesh position={[0, isKettle ? -0.92 : -1.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[isKettle ? 1.18 : 1.33, isKettle ? 1.2 : 1.35, 0.04, 64]} />
        <meshPhysicalMaterial {...getMaterialProps('stainless')} />
      </mesh>
    </group>
  );
};

