import React from 'react';
import { useConfig } from '@/store/ConfiguratorContext';
import { getMaterialProps } from './Materials';

export const Knob = () => {
  const { config } = useConfig();
  // Knob uses same material type as handle, but its own color (unless stainless where color is ignored)
  const materialProps = getMaterialProps(config.handleMaterial, config.knobColor);
  const isKettle = config.productType === 'kettle';
  
  // Sits precisely at the apex of the squashed dome: Lid posY + Lid dome height + margin
  const posY = isKettle ? 1.276 : 1.226;

  return (
    <group position={[0, posY, 0]}>
      {/* Premium Tapered Chrome Stem */}
      <mesh position={[0, -0.04, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.12, 0.10, 32]} />
        <meshPhysicalMaterial {...getMaterialProps('stainless')} />
      </mesh>

      {/* Main Knob - Modern Squashed Flattened Sphere for Premium Look */}
      <mesh scale={[1, 0.55, 1]} castShadow>
        <sphereGeometry args={[isKettle ? 0.18 : 0.22, 32, 32]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Stainless Steel Center Accent Washer / Screw Cap */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.015, 24]} />
        <meshPhysicalMaterial {...getMaterialProps('stainless')} />
      </mesh>
    </group>
  );
};


