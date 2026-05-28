'use client';
import React from 'react';
import { Camera } from 'lucide-react';

interface ExportButtonProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ canvasRef }) => {
  const handleExport = () => {
    if (!canvasRef.current) return;
    
    // Get image data URL from canvas (gl={{ preserveDrawingBuffer: true }} must be set on Canvas)
    const dataUrl = canvasRef.current.toDataURL('image/png');
    
    // Create a temporary link element to trigger download
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `product-render-${new Date().getTime()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button className="btn-export" onClick={handleExport}>
      <Camera size={20} />
      <span>Export HD Render</span>
    </button>
  );
};
