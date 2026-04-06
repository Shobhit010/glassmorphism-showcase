import React, { useEffect, useRef } from 'react';
import { GlassProvider, useGlass } from './context/GlassContext';
import { GlassContainer } from './components/GlassContainer';
import { ControlPanel } from './components/ControlPanel';
import { MusicPlayer, ProfileCard, DashboardCard, Sidebar } from './components/ShowcaseComponents';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Sparkles, 
  MousePointer2, 
  Code2, 
  Layers, 
  ChevronDown,
  Github,
  Twitter,
  ExternalLink
} from 'lucide-react';
import { cn } from './lib/utils';

const Background = () => {
  const { config } = useGlass();
  
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
      {/* Dynamic Background based on theme */}
      <div className={cn(
        "absolute inset-0 transition-all duration-1000",
        config.theme === 'light' && "bg-slate-100",
        config.theme === 'dark' && "bg-[#050505]",
        config.theme === 'neon' && "bg-[#0a0a1a]",
        config.theme === 'gradient' && "bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]"
      )} />

      {/* Animated Blobs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className={cn(
          "absolute -top-20 -left-20 h-[500px] w-[500px] rounded-full blur-[120px] opacity-30",
          config.theme === 'neon' ? "bg-cyan-500" : "bg-blue-600"
        )}
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0], 
          y: [0, -50, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className={cn(
          "absolute top-1/2 -right-20 h-[600px] w-[600px] rounded-full blur-[150px] opacity-20",
          config.theme === 'neon' ? "bg-purple-500" : "bg-indigo-600"
        )}
      />
      <motion.div 
        animate={{ 
          x: [0, 50, 0], 
          y: [0, 100, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className={cn(
          "absolute -bottom-20 left-1/3 h-[400px] w-[400px] rounded-full blur-[100px] opacity-25",
          config.theme === 'neon' ? "bg-pink-500" : "bg-purple-600"
        )}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
};

const FloatingGlass = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: 1, 
      scale: 1,
      y: [0, -20, 0],
      rotate: [0, 5, 0]
    }}
    transition={{ 
      duration: 5, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className={cn("absolute z-0 pointer-events-none", className)}
  >
    <GlassContainer className="h-32 w-32 md:h-48 md:w-48" intensity="medium" />
  </motion.div>
);

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center overflow-hidden">
      <FloatingGlass className="top-1/4 -left-20 -rotate-12" delay={0} />
      <FloatingGlass className="bottom-1/4 -right-20 rotate-12" delay={1} />
      <FloatingGlass className="top-1/3 right-1/4 scale-75 opacity-50" delay={2} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400 backdrop-blur-md"
      >
        <Sparkles className="h-3 w-3" />
        Design System v2.0
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mb-8 max-w-5xl text-6xl font-black tracking-tight text-white md:text-9xl leading-[0.9]"
      >
        Glassmorphism <br />
        <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent italic">
          Showcase
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-12 max-w-2xl text-lg text-white/50 md:text-xl font-medium leading-relaxed"
      >
        Experience the next generation of UI materials. An interactive playground to explore, customize, and build visually stunning glass interfaces.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-wrap justify-center gap-6"
      >
        <button className="group relative rounded-2xl bg-white px-10 py-5 font-bold text-black transition-all hover:scale-105 active:scale-95">
          <div className="absolute inset-0 rounded-2xl bg-white blur-xl opacity-0 group-hover:opacity-30 transition-opacity" />
          Explore Gallery
        </button>
        <button className="rounded-2xl border border-white/10 bg-white/5 px-10 py-5 font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95">
          Live Playground
        </button>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.div>
    </section>
  );
};

const AppContent = () => {
  const { config } = useGlass();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return (
    <div className={cn(
      "min-h-screen text-white transition-colors duration-500",
      config.theme === 'light' ? "text-slate-900" : "text-white"
    )}>
      <Background />
      
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full px-6 py-6">
        <GlassContainer className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4" intensity="medium">
          <div className="flex items-center gap-2 text-xl font-black tracking-tighter">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">G</div>
            GLASS.UI
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/60 md:flex">
            <a href="#" className="transition-colors hover:text-white">Gallery</a>
            <a href="#" className="transition-colors hover:text-white">Playground</a>
            <a href="#" className="transition-colors hover:text-white">Presets</a>
            <a href="#" className="transition-colors hover:text-white">Docs</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden text-white/60 transition-colors hover:text-white sm:block">
              <Github className="h-5 w-5" />
            </button>
            <button className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-90">
              Get Started
            </button>
          </div>
        </GlassContainer>
      </nav>

      <main ref={scrollRef}>
        <motion.div style={{ opacity, scale }}>
          <Hero />
        </motion.div>

        {/* Bento Grid Features */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-2">
            <GlassContainer className="md:col-span-2 md:row-span-2 p-10 flex flex-col justify-end min-h-[400px]" intensity="medium">
              <div className="space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Layers className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-bold">Multi-Layered Depth</h3>
                <p className="text-white/50 text-lg">Our engine simulates real-world light refraction through multiple layers of translucent material, creating a sense of physical presence.</p>
              </div>
            </GlassContainer>
            <GlassContainer className="md:col-span-2 p-10 flex flex-col justify-center" intensity="medium">
              <div className="flex items-center gap-6">
                <div className="h-14 w-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <MousePointer2 className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Dynamic Interaction</h3>
                  <p className="text-white/50">Components react to mouse movement with adaptive lighting and parallax effects.</p>
                </div>
              </div>
            </GlassContainer>
            <GlassContainer className="p-8 flex flex-col items-center justify-center text-center" intensity="medium">
              <Code2 className="h-8 w-8 text-emerald-400 mb-4" />
              <h3 className="font-bold">Clean Code</h3>
              <p className="text-xs text-white/40 mt-2">Optimized CSS output</p>
            </GlassContainer>
            <GlassContainer className="p-8 flex flex-col items-center justify-center text-center" intensity="medium">
              <Sparkles className="h-8 w-8 text-orange-400 mb-4" />
              <h3 className="font-bold">Premium UI</h3>
              <p className="text-xs text-white/40 mt-2">Awwwards level design</p>
            </GlassContainer>
          </div>
        </section>

        {/* Playground Section */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold md:text-6xl">Interactive Playground</h2>
            <p className="mx-auto max-w-2xl text-white/60">
              Tweak the properties in real-time and see how the glass material reacts to different environments and lighting conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Controls */}
            <div className="lg:col-span-4">
              <GlassContainer className="sticky top-32 h-[calc(100vh-160px)] overflow-y-auto" intensity="custom">
                <ControlPanel />
              </GlassContainer>
            </div>

            {/* Preview Area */}
            <div className="space-y-8 lg:col-span-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-8">
                  <MusicPlayer />
                  <DashboardCard />
                </div>
                <div className="space-y-8">
                  <ProfileCard />
                  <GlassContainer className="p-8" interactive>
                    <h4 className="mb-4 text-xl font-bold">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <button key={i} className="flex flex-col items-center gap-3 rounded-xl bg-white/5 p-4 transition-all hover:bg-white/10">
                          <div className="h-10 w-10 rounded-lg bg-blue-500/20" />
                          <span className="text-xs font-medium text-white/60">Action {i}</span>
                        </button>
                      ))}
                    </div>
                  </GlassContainer>
                </div>
              </div>

              {/* Advanced Dashboard Preview */}
              <GlassContainer className="w-full p-8" intensity="custom">
                <div className="flex h-[400px] gap-8">
                  <Sidebar />
                  <div className="flex-1 space-y-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold">Project Analytics</h3>
                      <div className="flex gap-2">
                        <button className="rounded-lg bg-white/5 px-4 py-2 text-sm font-medium">Week</button>
                        <button className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-blue-400">Month</button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="rounded-2xl bg-white/5 p-6">
                          <div className="mb-4 h-1 w-full rounded-full bg-white/10">
                            <div className="h-full w-2/3 rounded-full bg-blue-500" />
                          </div>
                          <div className="text-sm text-white/40">Metric {i}</div>
                          <div className="text-xl font-bold">8,234</div>
                        </div>
                      ))}
                    </div>
                    <div className="h-40 w-full rounded-2xl bg-white/5 p-6">
                      <div className="flex h-full items-end gap-2">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 60, 75, 40, 95].map((h, i) => (
                          <div 
                            key={i} 
                            style={{ height: `${h}%` }} 
                            className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-500/20 to-blue-500/60" 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassContainer>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="mb-8 flex justify-center gap-6">
              <Twitter className="h-6 w-6 text-white/40 hover:text-white" />
              <Github className="h-6 w-6 text-white/40 hover:text-white" />
              <ExternalLink className="h-6 w-6 text-white/40 hover:text-white" />
            </div>
            <p className="text-sm text-white/40">© 2026 Glassmorphism Showcase. Designed for the future.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="group space-y-4">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-blue-400 transition-all group-hover:bg-blue-500 group-hover:text-white">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-white/60">{description}</p>
  </div>
);

export default function App() {
  return (
    <GlassProvider>
      <AppContent />
    </GlassProvider>
  );
}
