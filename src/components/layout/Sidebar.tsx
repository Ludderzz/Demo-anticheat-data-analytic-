'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ShieldAlert, 
  Search, 
  Cpu, 
  BookOpen, 
  Database, 
  Activity, 
  ChevronLeft, 
  ChevronRight, 
  Sliders, 
  Terminal,
  ShieldCheck
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Investigation Workspace', href: '/investigation', icon: Search },
  { name: 'Detection DB', href: '/detection', icon: ShieldAlert },
  { name: 'ML Sandbox', href: '/playground', icon: Cpu },
  { name: 'Learning Roadmap', href: '/learning', icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [dbMode, setDbMode] = useState<'Demo' | 'Production'>('Demo');

  return (
    <aside 
      className={`hidden md:flex flex-col justify-between bg-cardBg border-r border-cardBorder transition-all duration-300 sticky top-0 h-screen z-30 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Section: Brand & Navigation */}
      <div className="p-4 space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accentCyan/10 border border-accentCyan/30 flex items-center justify-center text-accentCyan">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-bold text-white font-mono text-sm tracking-wide">PROJECT ARGUS</h1>
                <span className="text-[10px] font-mono text-gray-400">Telemetry Engine</span>
              </div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-darkBg border border-cardBorder text-gray-400 hover:text-white transition-colors mx-auto"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1 font-mono text-xs">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-accentCyan/10 border border-accentCyan/30 text-accentCyan font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-darkBg'
                }`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Database Mode & Status */}
      <div className="p-4 border-t border-cardBorder space-y-4">
        {!collapsed && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-accentCyan" /> Data Provider
              </span>
              <span className="text-[10px] text-safeGreen font-bold">{dbMode} Mode</span>
            </div>
            <div className="grid grid-cols-2 gap-1 bg-darkBg p-1 rounded-lg border border-cardBorder text-[11px] font-mono">
              <button
                onClick={() => setDbMode('Demo')}
                className={`py-1 rounded transition-colors ${dbMode === 'Demo' ? 'bg-accentCyan text-darkBg font-bold' : 'text-gray-400 hover:text-white'}`}
              >
                Demo
              </button>
              <button
                onClick={() => setDbMode('Production')}
                className={`py-1 rounded transition-colors ${dbMode === 'Production' ? 'bg-accentCyan text-darkBg font-bold' : 'text-gray-400 hover:text-white'}`}
              >
                Supabase
              </button>
            </div>
          </div>
        )}

        {/* Pipeline Health Status */}
        <div className="flex items-center justify-between bg-darkBg border border-cardBorder p-2.5 rounded-lg text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-safeGreen animate-pulse shrink-0" />
            {!collapsed && <span className="text-gray-300 text-[11px]">Pipeline Active</span>}
          </div>
          {!collapsed && (
            <span className="text-[10px] text-gray-500">99.9%</span>
          )}
        </div>
      </div>
    </aside>
  );
}