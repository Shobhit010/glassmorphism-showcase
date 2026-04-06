import React, { createContext, useContext, useState, ReactNode } from 'react';

export type GlassTheme = 'light' | 'dark' | 'neon' | 'gradient';

export interface GlassConfig {
  blur: number;
  opacity: number;
  borderOpacity: number;
  shadowDepth: number;
  saturation: number;
  noise: number;
  theme: GlassTheme;
  accentColor: string;
}

interface GlassContextType {
  config: GlassConfig;
  updateConfig: (updates: Partial<GlassConfig>) => void;
  resetConfig: () => void;
}

const defaultConfig: GlassConfig = {
  blur: 16,
  opacity: 0.1,
  borderOpacity: 0.2,
  shadowDepth: 20,
  saturation: 120,
  noise: 0.05,
  theme: 'dark',
  accentColor: '#3b82f6', // blue-500
};

const GlassContext = createContext<GlassContextType | undefined>(undefined);

export const GlassProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<GlassConfig>(defaultConfig);

  const updateConfig = (updates: Partial<GlassConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const resetConfig = () => setConfig(defaultConfig);

  return (
    <GlassContext.Provider value={{ config, updateConfig, resetConfig }}>
      {children}
    </GlassContext.Provider>
  );
};

export const useGlass = () => {
  const context = useContext(GlassContext);
  if (!context) {
    throw new Error('useGlass must be used within a GlassProvider');
  }
  return context;
};
