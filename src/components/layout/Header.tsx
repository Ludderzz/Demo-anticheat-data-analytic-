'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldAlert, Search, Cpu, BookOpen, Menu, X, BarChart3, Database } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Investigation', href: '/investigation', icon: Search },
  { name: 'Detection DB', href: '/detection', icon: ShieldAlert },
  { name: 'ML Playground', href: '/playground', icon: Cpu },
  { name: 'Learning Roadmap', href: '/learning', icon: BookOpen },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-darkBg/90 backdrop-blur-md border-b border-cardBorder">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <Link href="/investigation" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-accentCyan/10 border border-accentCyan/30 flex items-center justify-center text-accentCyan group-hover:bg-accentCyan group-hover:text-darkBg transition-all">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white font-mono tracking-wider text-sm">PROJECT ARGUS</span>
              <span className="text-[10px] font-mono bg-accentCyan/10 border border-accentCyan/30 text-accentCyan px-1.5 py-0.5 rounded">
                v1.2
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-400">Telemetry & Detection Engine</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-accentCyan/10 border border-accentCyan/30 text-accentCyan font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-cardBorder/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Status Badge & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 bg-cardBg border border-cardBorder px-3 py-1.5 rounded-lg text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-safeGreen animate-pulse" />
            <span className="text-gray-300">Live Pipeline</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-cardBg border border-cardBorder text-gray-400 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cardBg border-b border-cardBorder px-4 py-4 space-y-2 font-mono text-xs animate-fadeIn">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-accentCyan/10 border border-accentCyan/30 text-accentCyan font-bold'
                    : 'text-gray-300 hover:bg-darkBg'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}