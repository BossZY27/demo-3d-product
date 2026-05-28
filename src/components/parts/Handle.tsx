import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useConfig } from '@/store/ConfiguratorContext';
import { getMaterialProps } from './Materials';

export const Handle = () => {
  const { config } = useConfig();
  const materialProps = getMaterialProps(config.handleMaterial);
  const stainlessProps = getMaterialProps('stainless');
  const isKettle = config.productType === 'kettle';

  // 1. KETTLE: Spline path for the main metal core arch (slightly more sturdy and balanced)
  const kettleSteelCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.10, 0.55, 0),
      new THREE.Vector3(-1.16, 1.35, 0),
      new THREE.Vector3(-0.75, 1.95, 0),
      new THREE.Vector3(0, 2.10, 0),
      new THREE.Vector3(0.75, 1.95, 0),
      new THREE.Vector3(1.16, 1.35, 0),
      new THREE.Vector3(1.10, 0.55, 0),
    ]);
  }, []);

  // KETTLE: Spline path for the ergonomic grip sleeve (extended curve for standard realism)
  const kettleGripCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.90, 1.70, 0),
      new THREE.Vector3(-0.52, 2.00, 0),
      new THREE.Vector3(0, 2.12, 0),
      new THREE.Vector3(0.52, 2.00, 0),
      new THREE.Vector3(0.90, 1.70, 0),
    ]);
  }, []);

  // 2. POT: Loop handle curves (left and right)
  const potRightCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.44, 0.5, -0.22),
      new THREE.Vector3(1.85, 0.5, -0.20),
      new THREE.Vector3(2.0, 0.5, 0.0),
      new THREE.Vector3(1.85, 0.5, 0.20),
      new THREE.Vector3(1.44, 0.5, 0.22),
    ]);
  }, []);

  const potLeftCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.44, 0.5, 0.22),
      new THREE.Vector3(-1.85, 0.5, 0.20),
      new THREE.Vector3(-2.0, 0.5, 0.0),
      new THREE.Vector3(-1.85, 0.5, -0.20),
      new THREE.Vector3(-1.44, 0.5, -0.22),
    ]);
  }, []);

  return (
    <group>
      {isKettle ? (
        // --- KETTLE ARCH HANDLE (Dual-material) ---
        <group>
          {/* Left Metal Mount Bracket */}
          <group position={[-1.15, 0.55, 0]} rotation={[0, 0, Math.PI / 6]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.07, 0.09, 0.12, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[0, -0.05, 0]} castShadow>
              <boxGeometry args={[0.16, 0.04, 0.16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
          </group>

          {/* Right Metal Mount Bracket */}
          <group position={[1.15, 0.55, 0]} rotation={[0, 0, -Math.PI / 6]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.07, 0.09, 0.12, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[0, -0.05, 0]} castShadow>
              <boxGeometry args={[0.16, 0.04, 0.16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
          </group>

          {/* Steel Core Rod - Slightly thicker for strength */}
          <mesh castShadow>
            <tubeGeometry args={[kettleSteelCurve, 64, 0.052, 16, false]} />
            <meshPhysicalMaterial {...stainlessProps} />
          </mesh>

          {/* Ergonomic Plastic/Bakelite/Wood Grip - Beautifully proportional sleeve */}
          <mesh castShadow>
            <tubeGeometry args={[kettleGripCurve, 40, 0.125, 24, false]} />
            <meshPhysicalMaterial {...materialProps} />
          </mesh>
        </group>
      ) : (
        // --- POT SIDE HANDLES (Loop style with brackets) ---
        <group>
          {/* Right Handle Mount Pins */}
          <group position={[1.44, 0.5, 0]}>
            <mesh position={[0, 0, -0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.18, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[0, 0, 0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.18, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            {/* Elegant metal base plates */}
            <mesh position={[-0.01, 0, -0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.09, 0.03, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[-0.01, 0, 0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.09, 0.03, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
          </group>

          {/* Right Loop Handle */}
          <mesh castShadow>
            <tubeGeometry args={[potRightCurve, 32, 0.085, 24, false]} />
            <meshPhysicalMaterial {...materialProps} />
          </mesh>

          {/* Left Handle Mount Pins */}
          <group position={[-1.44, 0.5, 0]}>
            <mesh position={[0, 0, -0.22]} rotation={[0, 0, -Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.18, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[0, 0, 0.22]} rotation={[0, 0, -Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.18, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            {/* Elegant metal base plates */}
            <mesh position={[0.01, 0, -0.22]} rotation={[0, 0, -Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.09, 0.03, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
            <mesh position={[0.01, 0, 0.22]} rotation={[0, 0, -Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.09, 0.03, 16]} />
              <meshPhysicalMaterial {...stainlessProps} />
            </mesh>
          </group>

          {/* Left Loop Handle */}
          <mesh castShadow>
            <tubeGeometry args={[potLeftCurve, 32, 0.085, 24, false]} />
            <meshPhysicalMaterial {...materialProps} />
          </mesh>
        </group>
      )}
    </group>
  );
};

