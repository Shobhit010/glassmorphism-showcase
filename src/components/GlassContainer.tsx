import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { useGlass } from '../context/GlassContext';
import { cn } from '../lib/utils';

interface GlassContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  intensity?: 'low' | 'medium' | 'high' | 'custom';
}

export const GlassContainer: React.FC<GlassContainerProps> = ({
  children,
  className,
  interactive = false,
  intensity = 'custom',
  ...props
}) => {
  const { config } = useGlass();

  // Calculate styles based on config or presets
  const getStyles = () => {
    if (intensity === 'custom') {
      const isDark = config.theme === 'dark' || config.theme === 'neon';
      const baseColor = isDark ? '0, 0, 0' : '255, 255, 255';
      const borderColor = isDark ? '255, 255, 255' : '0, 0, 0';

      return {
        backgroundColor: `rgba(${baseColor}, ${config.opacity})`,
        backdropFilter: `blur(${config.blur}px) saturate(${config.saturation}%)`,
        WebkitBackdropFilter: `blur(${config.blur}px) saturate(${config.saturation}%)`,
        border: `1px solid rgba(${borderColor}, ${config.borderOpacity})`,
        boxShadow: `0 ${config.shadowDepth / 2}px ${config.shadowDepth}px rgba(0, 0, 0, 0.25)`,
      };
    }

    // Presets
    const presets = {
      low: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      },
      medium: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      },
      high: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
      },
    };

    return presets[intensity as keyof typeof presets];
  };

  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={getStyles()}
      className={cn(
        'relative overflow-hidden rounded-2xl group',
        interactive && 'cursor-pointer transition-all duration-300',
        className
      )}
      whileHover={interactive ? { scale: 1.02, y: -5 } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      {...props}
    >
      {/* Spotlight Effect */}
      {interactive && (
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.08), transparent 40%)`,
          }}
        />
      )}

      {/* Shine Effect */}
      {interactive && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)`,
            transform: `translateX(${(mousePos.x / (containerRef.current?.clientWidth || 1) - 0.5) * 20}px)`,
          }}
        />
      )}

      {/* Noise Texture Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: config.noise,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
