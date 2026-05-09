/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  MapPin, 
  Instagram, 
  Globe, 
  BarChart3, 
  Target,
  ArrowUpRight,
  Flame,
  Search,
  MessageSquare
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

const trendData = [
  { name: 'Sushi Tacos', popularity: 85, growth: '+24%', color: '#f97316' },
  { name: 'Matcha Latte', popularity: 92, growth: '+15%', color: '#10b981' },
  { name: 'Dirty Burgers', popularity: 78, growth: '+8%', color: '#6366f1' },
  { name: 'Açaí Bowls', popularity: 65, growth: '-5%', color: '#a855f7' },
  { name: 'Korean Fried Chicken', popularity: 89, growth: '+32%', color: '#f43f5e' },
];

const CompetitorCard = ({ name, distance, rating, trendingDish }: any) => (
  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 hover:border-indigo-500/30 transition-all group">
    <div className="flex justify-between items-start mb-3">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-xs">
          {name[0]}
        </div>
        <div>
          <h4 className="text-sm font-bold text-zinc-900 dark:text-white">{name}</h4>
          <p className="text-[10px] text-zinc-500 flex items-center gap-1">
            <MapPin className="w-2 h-2" /> {distance} km away
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-900 dark:text-white bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded">
        ★ {rating}
      </div>
    </div>
    <div className="pt-3 border-t border-black/5 dark:border-white/5">
      <p className="text-[10px] text-zinc-500 uppercase font-mono mb-1">Trending Signature</p>
      <p className="text-xs font-medium text-indigo-500 dark:text-indigo-400 flex items-center gap-1">
        <Flame className="w-3 h-3" /> {trendingDish}
      </p>
    </div>
  </div>
);

export const MarketTrends = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-(--breakpoint-2xl) mx-auto">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 text-orange-500 mb-2">
            <Globe className="w-5 h-5 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">Global & Local Sentiment Engine</span>
          </div>
          <h2 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-2">
            Market Intelligence
          </h2>
          <p className="text-zinc-500 max-w-lg">
            AI-driven competitive analysis. We scan social media buzz, local reviews, and search volume to find your next bestseller.
          </p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-400 text-xs font-bold flex items-center gap-2">
             <MapPin className="w-4 h-4" /> New York, NY
           </button>
           <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/20">
             Export Market Report
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Social Buzz Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Instagram className="w-5 h-5 text-rose-500" />
                Social Momentum
              </h3>
              <div className="flex items-center gap-4 text-xs font-medium text-zinc-500">
                <span>Last 24 Hours</span>
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    fontSize={10} 
                    stroke="#888"
                    interval={0}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ 
                      backgroundColor: '#18181b', 
                      borderColor: '#27272a', 
                      borderRadius: '12px',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="popularity" radius={[6, 6, 0, 0]}>
                    {trendData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-500" />
                Competitor Watch
              </h3>
              <div className="space-y-4">
                <CompetitorCard name="Le Petit Bistro" distance="0.8" rating="4.8" trendingDish="Duck Confit" />
                <CompetitorCard name="Green Bowl Co." distance="1.2" rating="4.5" trendingDish="Kale Pesto Pasta" />
                <CompetitorCard name="The Roast House" distance="2.5" rating="4.9" trendingDish="Cold Brew Tonic" />
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-orange-500/10 via-rose-500/5 to-transparent border border-orange-500/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                <Flame className="w-24 h-24 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Hot Opportunity</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                AI detected a "Sushi Burrito" spike in Google Trends for your area. You currently have no menu items in this category.
              </p>
              <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Profit Potential</span>
                  <span className="text-xs font-bold text-emerald-500">+18% Monthly</span>
                </div>
                <button className="w-full py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold shadow-lg shadow-orange-500/20">
                  Generate Recipe Idea
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-black dark:bg-[#111113] border border-black/5 dark:border-white/5">
            <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Trending Now
            </h3>
            <div className="space-y-6">
              {[
                { tag: '#PlantBased', volume: '12K mentions', delta: '+12%' },
                { tag: '#ZeroWasteKitchen', volume: '8.4K mentions', delta: '+45%' },
                { tag: '#SpicyMargarita', volume: '22K mentions', delta: '+112%' },
              ].map((trend, i) => (
                <div key={i} className="flex justify-between items-center group cursor-pointer hover:bg-white/5 p-2 -m-2 rounded-xl transition-all">
                  <div>
                    <p className="text-sm font-bold text-zinc-300 group-hover:text-white">{trend.tag}</p>
                    <p className="text-[10px] text-zinc-500">{trend.volume}</p>
                  </div>
                  <div className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> {trend.delta}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#18181b] border border-white/5 space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                 <MessageSquare className="w-5 h-5" />
               </div>
               <div>
                 <h4 className="text-sm font-bold text-white">Public Sentiment</h4>
                 <p className="text-[10px] text-zinc-500">Across 12 local platforms</p>
               </div>
             </div>
             
             <div className="space-y-3">
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span className="text-emerald-400 font-bold uppercase">Positive</span>
                   <span className="text-zinc-400">82%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500" style={{ width: '82%' }} />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span className="text-zinc-500 font-bold uppercase">Neutral</span>
                   <span className="text-zinc-400">12%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-zinc-600" style={{ width: '12%' }} />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span className="text-rose-400 font-bold uppercase">Negative</span>
                   <span className="text-zinc-400">6%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-rose-500" style={{ width: '6%' }} />
                 </div>
               </div>
             </div>
          </div>

          <button className="w-full p-6 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 transition-all text-center">
            <Search className="w-6 h-6 mx-auto mb-2" />
            <p className="text-sm font-bold">Deep Scan Competition</p>
            <p className="text-[10px] opacity-60">Full city-wide menu analysis</p>
          </button>
        </div>
      </div>
    </div>
  );
};
