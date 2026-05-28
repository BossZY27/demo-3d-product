'use client';
import React from 'react';

interface MaterialSelectorProps {
  label: string;
  selectedMaterial: string;
  selectedColor?: string;
  onMaterialChange: (val: any) => void;
  onColorChange?: (val: string) => void;
  allowedMaterials: string[];
}

const COLORS = ['#FF5733', '#33FF57', '#3357FF', '#FFC300', '#F39C12', '#9B59B6', '#1a1a1a', '#dddddd'];

export const MaterialSelector: React.FC<MaterialSelectorProps> = ({
  label,
  selectedMaterial,
  selectedColor,
  onMaterialChange,
  onColorChange,
  allowedMaterials
}) => {
  return (
    <div className="selector-group">
      <label>{label}</label>
      <div className="material-buttons">
        {allowedMaterials.map(mat => (
          <button
            key={mat}
            className={`btn-material ${selectedMaterial === mat ? 'active' : ''}`}
            onClick={() => onMaterialChange(mat)}
          >
            {mat.charAt(0).toUpperCase() + mat.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Show color swatches if Enamel or if Bakelite (for knob) */}
      {(selectedMaterial === 'enamel' || (selectedMaterial === 'bakelite' && onColorChange)) && (
        <div className="color-swatches">
          {COLORS.map(c => (
            <button
              key={c}
              className={`swatch ${selectedColor === c ? 'active-swatch' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => onColorChange?.(c)}
              aria-label={`Select color ${c}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
