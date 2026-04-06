import React from 'react';
import { GlassContainer } from './GlassContainer';
import { cn } from '../lib/utils';
import { 
  User, 
  Music, 
  Play, 
  SkipForward, 
  SkipBack, 
  Heart, 
  MessageSquare, 
  Share2,
  Bell,
  Search,
  LayoutGrid,
  Settings,
  LogOut,
  TrendingUp,
  Users,
  CreditCard,
  Box,
  X,
  Check,
  Copy
} from 'lucide-react';
import { motion } from 'motion/react';

export const GlassModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode 
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <GlassContainer 
        className="relative w-full max-w-2xl overflow-hidden" 
        intensity="high"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </GlassContainer>
    </div>
  );
};

export const MusicPlayer: React.FC = () => (
  <GlassContainer className="w-full max-w-md p-6" interactive>
    <div className="flex flex-col gap-6">
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl">
        <img 
          src="https://picsum.photos/seed/music/400/400" 
          alt="Album Art" 
          className="h-full w-full object-cover opacity-80 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="space-y-1">
        <h4 className="text-xl font-bold text-white">Ethereal Dreams</h4>
        <p className="text-sm text-white/60">Lumina Collective</p>
      </div>
      <div className="space-y-2">
        <div className="h-1.5 w-full rounded-full bg-white/10">
          <div className="h-full w-1/3 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-tighter">
          <span>1:24</span>
          <span>4:02</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <button className="text-white/60 hover:text-white"><SkipBack /></button>
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl transition-transform hover:scale-110">
          <Play fill="black" />
        </button>
        <button className="text-white/60 hover:text-white"><SkipForward /></button>
      </div>
    </div>
  </GlassContainer>
);

export const ProfileCard: React.FC = () => (
  <GlassContainer className="w-full max-w-sm p-8 text-center" interactive>
    <div className="relative mx-auto mb-6 h-24 w-24">
      <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20 blur-xl" />
      <img 
        src="https://picsum.photos/seed/avatar/200/200" 
        alt="Avatar" 
        className="relative h-full w-full rounded-full border-2 border-white/20 object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <h4 className="text-2xl font-bold text-white">Alex Rivera</h4>
    <p className="mb-6 text-sm text-white/60">Interaction Designer @ GlassUI</p>
    <div className="mb-8 grid grid-cols-3 gap-4 border-y border-white/10 py-4">
      <div>
        <div className="text-lg font-bold text-white">12k</div>
        <div className="text-[10px] uppercase tracking-widest text-white/40">Followers</div>
      </div>
      <div>
        <div className="text-lg font-bold text-white">842</div>
        <div className="text-[10px] uppercase tracking-widest text-white/40">Following</div>
      </div>
      <div>
        <div className="text-lg font-bold text-white">156</div>
        <div className="text-[10px] uppercase tracking-widest text-white/40">Projects</div>
      </div>
    </div>
    <div className="flex gap-3">
      <button className="flex-1 rounded-xl bg-white py-3 text-sm font-bold text-black transition-opacity hover:opacity-90">Follow</button>
      <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10">
        <MessageSquare className="h-5 w-5" />
      </button>
    </div>
  </GlassContainer>
);

export const DashboardCard: React.FC = () => (
  <GlassContainer className="w-full p-6" interactive>
    <div className="flex items-start justify-between mb-8">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
          <TrendingUp className="h-6 w-6" />
        </div>
        <div>
          <h5 className="text-sm font-medium text-white/60">Total Revenue</h5>
          <p className="text-2xl font-bold text-white">$42,890.00</p>
        </div>
      </div>
      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">+12.5%</span>
    </div>
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/60">Monthly Target</span>
        <span className="text-white">85%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/10">
        <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
      </div>
    </div>
  </GlassContainer>
);

export const Sidebar: React.FC = () => (
  <GlassContainer className="h-full w-20 flex-col items-center gap-8 py-8 hidden md:flex">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
      <Box className="h-6 w-6" />
    </div>
    <div className="flex flex-col gap-6">
      <NavItem icon={LayoutGrid} active />
      <NavItem icon={Users} />
      <NavItem icon={CreditCard} />
      <NavItem icon={TrendingUp} />
      <NavItem icon={Search} />
    </div>
    <div className="mt-auto flex flex-col gap-6">
      <NavItem icon={Settings} />
      <NavItem icon={LogOut} />
    </div>
  </GlassContainer>
);

const NavItem = ({ icon: Icon, active = false }: { icon: any; active?: boolean }) => (
  <button className={cn(
    "flex h-12 w-12 items-center justify-center rounded-xl transition-all",
    active ? "bg-white/10 text-white" : "text-white/40 hover:bg-white/5 hover:text-white"
  )}>
    <Icon className="h-5 w-5" />
  </button>
);
