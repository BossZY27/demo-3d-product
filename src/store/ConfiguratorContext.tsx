'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ProductType = 'pot' | 'kettle';
export type MaterialType = 'enamel' | 'stainless' | 'bakelite';

export interface ConfigState {
  productType: ProductType;
  bodyMaterial: MaterialType;
  bodyColor: string;
  lidMaterial: MaterialType;
  lidColor: string;
  handleMaterial: MaterialType;
  knobColor: string;
}

interface ConfigContextProps {
  config: ConfigState;
  updateConfig: (updates: Partial<ConfigState>) => void;
}

const defaultConfig: ConfigState = {
  productType: 'pot',
  bodyMaterial: 'enamel',
  bodyColor: '#FF5733', // Default Orange/Red Enamel
  lidMaterial: 'enamel',
  lidColor: '#FF5733',
  handleMaterial: 'bakelite',
  knobColor: '#222222', // Dark grey
};

const ConfigContext = createContext<ConfigContextProps | undefined>(undefined);

export const ConfigProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<ConfigState>(defaultConfig);

  const updateConfig = (updates: Partial<ConfigState>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  return (
    <ConfigContext.Provider value={{ config, updateConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
