import React from 'react';
import { useConfig } from '@/store/ConfiguratorContext';
import { getMaterialProps } from './Materials';

export const Lid = () => {
  const { config } = useConfig();
  const materialProps = getMaterialProps(config.lidMaterial, config.lidColor);
  const isKettle = config.productType === 'kettle';

  // Matched to the exact top edges of the new lathed bodies
  const radius = isKettle ? 1.0 : 1.5;
  const posY = isKettle ? 1.08 : 1.03;
  const domeScaleY = isKettle ? 0.18 : 0.12;

  return (
    <group position={[0, posY, 0]}>
      {/* Sleek Polished Stainless Lid Rim Bevel */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, 0.04, 64]} />
        <meshPhysicalMaterial {...getMaterialProps('stainless')} />
      </mesh>
      
      {/* Elegant Dome of the lid - Squashed Hemisphere starting at y = 0 */}
      <mesh position={[0, 0.02, 0]} scale={[1, domeScaleY, 1]} castShadow receiveShadow>
        <sphereGeometry args={[radius * 0.98, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
    </group>
  );
};


