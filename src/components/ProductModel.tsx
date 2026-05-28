import React, { useRef } from 'react';
import { Group } from 'three';
import { Body } from './parts/Body';
import { Lid } from './parts/Lid';
import { Handle } from './parts/Handle';
import { Spout } from './parts/Spout';
import { Knob } from './parts/Knob';
import { useFrame } from '@react-three/fiber';

export const ProductModel = () => {
  const groupRef = useRef<Group>(null);

  // Optional: Add a gentle rotation or floating animation if desired
  // useFrame((state) => {
  //   if (groupRef.current) {
  //     groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  //   }
  // });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <Body />
      <Lid />
      <Handle />
      <Spout />
      <Knob />
    </group>
  );
};
