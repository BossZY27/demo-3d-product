import * as THREE from 'three';
import { MaterialType } from '@/store/ConfiguratorContext';

export const getMaterialProps = (type: MaterialType, color?: string) => {
  switch (type) {
    case 'enamel':
      return {
        roughness: 0.15,
        metalness: 0.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.5,
        color: color || '#FF5733',
      };
    case 'stainless':
      return {
        roughness: 0.32,             // Realistic brushed/satin finish to diffuse reflections
        metalness: 1.0,              // 100% metallic base
        clearcoat: 0.0,              // No clearcoat gloss for authentic cookware steel
        clearcoatRoughness: 0.0,
        envMapIntensity: 1.8,        // Soft reflection of the environment lights
        color: '#fdfdfd',            // Pure bright silver base color
      };
    case 'bakelite':
      return {
        roughness: 0.6,
        metalness: 0.1,
        clearcoat: 0.2,
        clearcoatRoughness: 0.6,
        color: color || '#1a1a1a',
      };
    default:
      return {
        roughness: 0.5,
        metalness: 0.5,
        color: '#ffffff',
      };
  }
};
