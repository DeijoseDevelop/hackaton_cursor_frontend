'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Map, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/map/', label: 'Mapa', icon: Map },
  { href: '/perfil/', label: 'Perfil', icon: User },
  { href: '/admin/extract/', label: 'Admin', icon: Sparkles },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile floating dock */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 md:hidden">
        <div className="glass-strong rounded-full px-2 py-2 flex items-center gap-1 shadow-card">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center px-4 py-2 rounded-full transition-all duration-300"
              >
                {isActive && (
                  <motion.div
                    layoutId="dockGlow"
                    className="absolute inset-0 rounded-full bg-neon-cyan/20 border border-neon-cyan/30"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive ? 'text-neon-cyan' : 'text-text-muted'
                  }`}
                />
                <span
                  className={`relative z-10 text-[9px] mt-0.5 font-medium font-label transition-colors duration-300 ${
                    isActive ? 'text-neon-cyan' : 'text-text-muted'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop top nav */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 glass border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-bold text-sm font-headline shadow-glow-cyan">
                CJ
              </div>
              <span className="font-bold text-text-primary font-headline">Cartagena Joven</span>
            </Link>
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all font-label ${
                        isActive
                          ? 'text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20'
                          : 'text-text-muted hover:text-text-secondary hover:bg-white/[0.04]'
                      }`}
                    >
                      <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
