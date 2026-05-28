'use client';
import React, { useRef } from 'react';
import { Scene } from '@/components/Scene';
import { Sidebar } from '@/components/ui/Sidebar';
import { ConfigProvider } from '@/store/ConfiguratorContext';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <ConfigProvider>
      <main className="app-container">
        <div className="canvas-container">
          <Scene ref={canvasRef} />
        </div>
        <Sidebar canvasRef={canvasRef} />
      </main>
    </ConfigProvider>
  );
}
