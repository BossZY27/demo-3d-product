import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useConfig } from '@/store/ConfiguratorContext';
import { getMaterialProps } from './Materials';

export const Spout = () => {
  const { config } = useConfig();
  const isKettle = config.productType === 'kettle';
  
  // The spout matches the body material and color
  const materialProps = getMaterialProps(config.bodyMaterial, config.bodyColor);
  const stainlessProps = getMaterialProps('stainless');

  // Classic outward-pointing curved spout (matches reference image, never curls backward)
  const spoutCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.9, -0.4, 0),     // Start deep inside the body
      new THREE.Vector3(1.30, -0.28, 0),   // Exit connection point
      new THREE.Vector3(1.70, -0.05, 0),   // Bow outward
      new THREE.Vector3(1.98, 0.18, 0),    // Curve upward smoothly
      new THREE.Vector3(2.12, 0.30, 0),    // Terminate pointing up and outward (45 degrees)
    ]);
  }, []);

  if (!isKettle) return null;

  return (
    <group>
      {/* Robust Classic Curved Spout Tube */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[spoutCurve, 64, 0.10, 24, false]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Decorative Stainless Steel Pouring Tip Ring - Angled Bevel */}
      <group position={[2.12, 0.30, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.104, 0.104, 0.03, 24]} />
          <meshPhysicalMaterial {...stainlessProps} />
        </mesh>
      </group>

      {/* Weld Reinforcement Collar at the Kettle base */}
      <group position={[1.30, -0.28, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[0.15, 0.035, 12, 24]} />
          <meshPhysicalMaterial {...materialProps} />
        </mesh>
      </group>
    </group>
  );
};

