'use client';
import React from 'react';
import { useConfig } from '@/store/ConfiguratorContext';
import { MaterialSelector } from './MaterialSelector';
import { ExportButton } from './ExportButton';

export const Sidebar: React.FC<{ canvasRef: React.RefObject<HTMLCanvasElement | null> }> = ({ canvasRef }) => {
  const { config, updateConfig } = useConfig();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Studio Configurator</h1>
        <p>Design your premium kitchenware</p>
      </div>

      <div className="config-scroll">
        <div className="config-section">
          <label>Product Type</label>
          <div className="product-toggle">
            <button 
              className={`btn-toggle ${config.productType === 'pot' ? 'active' : ''}`}
              onClick={() => updateConfig({ productType: 'pot' })}
            >
              Cooking Pot
            </button>
            <button 
              className={`btn-toggle ${config.productType === 'kettle' ? 'active' : ''}`}
              onClick={() => updateConfig({ productType: 'kettle' })}
            >
              Tea Kettle
            </button>
          </div>
        </div>

        <MaterialSelector 
          label="Body Material & Color"
          selectedMaterial={config.bodyMaterial}
          selectedColor={config.bodyColor}
          onMaterialChange={(mat) => updateConfig({ bodyMaterial: mat })}
          onColorChange={(color) => updateConfig({ bodyColor: color })}
          allowedMaterials={['enamel', 'stainless']}
        />

        <MaterialSelector 
          label="Lid Material & Color"
          selectedMaterial={config.lidMaterial}
          selectedColor={config.lidColor}
          onMaterialChange={(mat) => updateConfig({ lidMaterial: mat })}
          onColorChange={(color) => updateConfig({ lidColor: color })}
          allowedMaterials={['enamel', 'stainless']}
        />

        <MaterialSelector 
          label="Handle Material"
          selectedMaterial={config.handleMaterial}
          onMaterialChange={(mat) => updateConfig({ handleMaterial: mat })}
          allowedMaterials={['bakelite', 'stainless']}
        />

        <MaterialSelector 
          label="Knob Color"
          selectedMaterial={'enamel'} // Fake enamel to force color swatches to show
          selectedColor={config.knobColor}
          onMaterialChange={() => {}} 
          onColorChange={(color) => updateConfig({ knobColor: color })}
          allowedMaterials={[]}
        />
      </div>

      <div className="sidebar-footer">
        <ExportButton canvasRef={canvasRef} />
      </div>
    </aside>
  );
};
