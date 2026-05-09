/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar, Header } from './components/layout/Shell';
import { DashboardOverview } from './components/dashboard/Overview';
import { LiveOrders } from './components/orders/LiveOrders';
import { AIInsightsPage } from './components/dashboard/AIInsightsPage';
import { MenuManagement } from './components/menu/MenuManagement';
import { MarketTrends } from './components/trends/MarketTrends';
import { Inventory } from './components/inventory/Inventory';
import { CRM } from './components/crm/CRM';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, BrainCircuit, X, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'orders':
        return <LiveOrders />;
      case 'menu':
        return <MenuManagement />;
      case 'inventory':
        return <Inventory />;
      case 'customers':
        return <CRM />;
      case 'insights':
        return <AIInsightsPage />;
      case 'trends':
        return <MarketTrends />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600">
            <Zap className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-xl font-bold italic">Module Implementation Pending</p>
            <p className="text-sm">This section is currently being simulated by our AI Core.</p>
          </div>
        );
    }
  };

  return (
    <div className={cn(
      "min-h-screen flex transition-colors duration-300 font-sans selection:bg-orange-500/30 selection:text-orange-500",
      theme === 'dark' ? "bg-[#0A0A0B] text-zinc-100" : "bg-zinc-50 text-zinc-900"
    )}>
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isCollapsed={isSidebarCollapsed} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden transition-all duration-300">
        {/* Subtle mesh background effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <Header 
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Global Floating AI Copilot */}
        <div className="fixed bottom-8 right-8 z-[100]">
          <AnimatePresence>
            {isCopilotOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute bottom-16 right-0 w-80 h-96 bg-[#18181b] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="p-4 bg-indigo-600 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white">
                    <BrainCircuit className="w-5 h-5" />
                    <span className="font-bold text-sm tracking-tight">AI Assistant</span>
                  </div>
                  <button onClick={() => setIsCopilotOpen(false)} className="p-1 hover:bg-white/10 rounded">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  <div className="p-3 bg-white/5 rounded-2xl rounded-tl-none">
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Hello! I'm your AI Copilot. I'm analyzing your real-time operations data. How can I help you today?
                    </p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-2xl rounded-tl-none">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Today's Quick Tip</p>
                    <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                      Based on current velocity, your "Craft Beef Burger" will run out of inventory by 8:30 PM. Should I adjust the digital menu availability?
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white/5 border-t border-white/5">
                  <div className="flex items-center gap-2 p-2 px-3 rounded-xl bg-white/5 border border-white/5">
                    <input 
                      type="text" 
                      placeholder="Ask anything..." 
                      className="bg-transparent border-none outline-none text-xs text-white w-full"
                    />
                    <button className="text-zinc-500 hover:text-white">
                      <Zap className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <button 
            onClick={() => setIsCopilotOpen(!isCopilotOpen)}
            className="w-14 h-14 rounded-full bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
          >
            {isCopilotOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6 group-hover:hidden" />}
            {!isCopilotOpen && <Zap className="w-6 h-6 hidden group-hover:block animate-pulse" />}
          </button>
        </div>
      </main>
    </div>
  );
}

