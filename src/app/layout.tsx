import type { Metadata } from 'next';
import { Analytics } from "@vercel/analytics/react";
import Link from 'next/link';
import { Shield, Search, Activity, BookOpen } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Project Argus | Telemetry & Detection Engine',
  description: 'Real-time behavioral telemetry analysis and NMS packet inspection for Minecraft anti-cheat systems.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0f19] text-gray-100 min-h-screen selection:bg-cyan-400 selection:text-black font-sans antialiased">
        {/* Navigation Bar */}
        <header className="border-b border-gray-800 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-mono font-bold tracking-tight text-white text-base">
                ARGUS<span className="text-cyan-400">.ENGINE</span>
              </span>
            </div>
            <nav className="flex items-center gap-6 font-mono text-xs">
              <Link href="/" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" /> Dashboard
              </Link>
              <Link href="/investigation" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-cyan-400" /> Investigation
              </Link>
              <Link href="/help" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Help
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="px-4 pb-16">
          {children}
        </main>
        
        {/* Vercel Analytics Injection */}
        <Analytics />
      </body>
    </html>
  );
}