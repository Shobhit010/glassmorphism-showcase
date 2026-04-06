import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGlass, GlassTheme } from '../context/GlassContext';
import { 
  Settings, 
  RefreshCcw, 
  Copy, 
  Sun, 
  Moon, 
  Zap, 
  Palette,
  Layers,
  Wind,
  Droplets,
  Box,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GlassModal } from './ShowcaseComponents';

export const ControlPanel: React.FC = () => {
  const { config, updateConfig, resetConfig } = useGlass();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const themes: { id: GlassTheme; icon: any; label: string; color: string }[] = [
    { id: 'light', icon: Sun, label: 'Light', color: 'bg-orange-500' },
    { id: 'dark', icon: Moon, label: 'Dark', color: 'bg-slate-700' },
    { id: 'neon', icon: Zap, label: 'Neon', color: 'bg-purple-500' },
    { id: 'gradient', icon: Palette, label: 'Gradient', color: 'bg-blue-500' },
  ];

  const getCssCode = () => {
    const isDark = config.theme === 'dark' || config.theme === 'neon';
    const baseColor = isDark ? '0, 0, 0' : '255, 255, 255';
    const borderColor = isDark ? '255, 255, 255' : '0, 0, 0';

    return `
.glass-panel {
  background: rgba(${baseColor}, ${config.opacity});
  backdrop-filter: blur(${config.blur}px) saturate(${config.saturation}%);
  -webkit-backdrop-filter: blur(${config.blur}px) saturate(${config.saturation}%);
  border: 1px solid rgba(${borderColor}, ${config.borderOpacity});
  border-radius: 24px;
  box-shadow: 0 ${config.shadowDepth / 2}px ${config.shadowDepth}px rgba(0, 0, 0, 0.2);
}
    `.trim();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCssCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col gap-8 p-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white">
            <Settings className="h-5 w-5 text-blue-400" />
            Playground
          </h3>
          <p className="text-xs text-white/40">Customize your glass material</p>
        </div>
        <button
          onClick={resetConfig}
          className="group rounded-full p-2 text-white/60 transition-all hover:bg-white/10 hover:text-white"
          title="Reset to default"
        >
          <RefreshCcw className="h-4 w-4 transition-transform group-hover:rotate-180" />
        </button>
      </div>

      {/* Theme Selection */}
      <div className="space-y-4">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Visual Style</label>
        <div className="grid grid-cols-2 gap-3">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => updateConfig({ theme: t.id })}
              className={cn(
                "group relative flex items-center gap-3 overflow-hidden rounded-2xl border p-4 text-sm transition-all",
                config.theme === t.id 
                  ? "border-blue-500/50 bg-blue-500/10 text-white" 
                  : "border-white/5 bg-white/5 text-white/50 hover:border-white/10 hover:bg-white/10"
              )}
            >
              <div className={cn("h-2 w-2 rounded-full", t.color)} />
              <t.icon className="h-4 w-4" />
              {t.label}
              {config.theme === t.id && (
                <motion.div layoutId="active-theme" className="absolute inset-0 border-2 border-blue-500/50 rounded-2xl" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-7">
        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Material Properties</label>
        <Slider
          label="Backdrop Blur"
          icon={Wind}
          value={config.blur}
          min={0}
          max={64}
          onChange={(v) => updateConfig({ blur: v })}
          suffix="px"
        />
        <Slider
          label="Surface Opacity"
          icon={Droplets}
          value={config.opacity}
          min={0}
          max={0.8}
          step={0.01}
          onChange={(v) => updateConfig({ opacity: v })}
          suffix=""
        />
        <Slider
          label="Edge Highlight"
          icon={Box}
          value={config.borderOpacity}
          min={0}
          max={0.8}
          step={0.01}
          onChange={(v) => updateConfig({ borderOpacity: v })}
          suffix=""
        />
        <Slider
          label="Shadow Depth"
          icon={Layers}
          value={config.shadowDepth}
          min={0}
          max={120}
          onChange={(v) => updateConfig({ shadowDepth: v })}
          suffix="px"
        />
      </div>

      <div className="mt-auto pt-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-blue-600 py-4 font-bold text-white transition-all hover:bg-blue-500 active:scale-[0.98]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <Copy className="h-4 w-4" />
          Export Material
        </button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <GlassModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            title="Export CSS Styles"
          >
            <div className="space-y-6">
              <p className="text-sm text-white/60">Copy this CSS to apply the current glassmorphism style to your components.</p>
              <div className="relative">
                <pre className="overflow-x-auto rounded-xl bg-black/40 p-6 font-mono text-sm text-blue-300 border border-white/5">
                  {getCssCode()}
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl bg-white/5 px-6 py-3 text-sm font-bold hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </GlassModal>
        )}
      </AnimatePresence>
    </div>
  );
};

interface SliderProps {
  label: string;
  icon: any;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  suffix: string;
}

const Slider: React.FC<SliderProps> = ({ label, icon: Icon, value, min, max, step = 1, onChange, suffix }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-white/80">
          <Icon className="h-4 w-4 opacity-50" />
          {label}
        </span>
        <span className="text-xs font-mono text-blue-400">
          {value.toFixed(step < 1 ? 2 : 0)}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-blue-500"
      />
    </div>
  );
};
