import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Zap, 
  Eye, 
  EyeOff,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from '@/lib/utils';
import { Dish } from '@/types';

const mockDishes: Dish[] = [
  {
    id: '1',
    name: 'Truffle Mushroom Pasta',
    description: 'Creamy fettuccine with wild mushrooms and black truffle oil.',
    price: 24.00,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    performance: 'high',
    dailyDemandForecast: 45
  },
  {
    id: '2',
    name: 'Wagyu Beef Burger',
    description: 'Aged wagyu beef with caramelized onions and brioche bun.',
    price: 18.50,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    performance: 'high',
    dailyDemandForecast: 60
  },
  {
    id: '3',
    name: 'Artisan Margherita',
    description: 'San Marzano tomatoes, buffalo mozzarella, and fresh basil.',
    price: 16.00,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: false,
    performance: 'medium',
    dailyDemandForecast: 30
  }
];

const DishCard = ({ dish }: { dish: Dish; key?: string }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="group bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-3xl overflow-hidden hover:border-orange-500/30 transition-all transition-colors duration-300 shadow-sm dark:shadow-none"
  >
    <div className="relative h-48 overflow-hidden">
      <img 
        src={dish.image} 
        alt={dish.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute top-4 left-4 flex gap-2">
        <span className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
          {dish.category}
        </span>
        {dish.performance === 'high' && (
          <span className="px-2 py-1 rounded-lg bg-orange-500 text-[10px] font-bold text-white flex items-center gap-1">
            <Star className="w-3 h-3 fill-white" /> Trending
          </span>
        )}
      </div>
      <div className="absolute top-4 right-4 translate-x-12 group-hover:translate-x-0 transition-transform">
        <button className="p-2 rounded-xl bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
          <Edit3 className="w-4 h-4" />
        </button>
      </div>
    </div>

    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-zinc-900 dark:text-white group-hover:text-orange-500 transition-colors uppercase leading-tight">
          {dish.name}
        </h3>
        <span className="text-lg font-black text-zinc-900 dark:text-white">
          {formatCurrency(dish.price)}
        </span>
      </div>
      
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6 line-clamp-2 leading-relaxed">
        {dish.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5">
        <div className="flex items-center gap-4">
          <button className={cn(
             "flex items-center gap-1.5 text-[10px] font-bold uppercase transition-colors",
             dish.isAvailable ? "text-emerald-500" : "text-zinc-400"
          )}>
            {dish.isAvailable ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            {dish.isAvailable ? 'Visible' : 'Hidden'}
          </button>
        </div>
        <div className="flex items-center gap-2">
           <div className="text-right">
             <p className="text-[10px] text-zinc-500 uppercase font-mono leading-none mb-1">AI Forecast</p>
             <p className="text-sm font-bold text-zinc-900 dark:text-white">{dish.dailyDemandForecast}/day</p>
           </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export const MenuManagement = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Burgers', 'Pasta', 'Pizza', 'Beverages', 'Dessert'];

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="lg:flex justify-between items-end gap-6 space-y-6 lg:space-y-0">
        <div>
          <h2 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight flex items-center gap-4">
            Menu Studio
            <span className="text-xs font-bold px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full">v2.1</span>
          </h2>
          <p className="text-zinc-500 mt-2 max-w-md">
            Design your dining experience. AI suggests pricing and availability based on real-time inventory velocity.
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-300 font-bold hover:bg-black/10 dark:hover:bg-white/10 transition-all">
            <Zap className="w-5 h-5 text-indigo-500" />
            AI Pricing Audit
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)]">
            <Plus className="w-5 h-5" />
            New Creation
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between border-y border-black/5 dark:border-white/5 py-6">
        <div className="flex bg-black/5 dark:bg-white/5 p-1.5 rounded-2xl border border-black/5 dark:border-white/5 overflow-x-auto max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                activeCategory === cat 
                  ? "bg-white dark:bg-white/10 text-zinc-900 dark:text-white shadow-xl" 
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="flex-1 lg:w-64 flex items-center gap-3 bg-black/5 dark:bg-white/5 px-4 py-3 rounded-2xl border border-black/5 dark:border-white/5">
            <Search className="w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Filter dishes..." 
              className="bg-transparent border-none outline-none text-xs text-zinc-900 dark:text-white w-full"
            />
          </div>
          <button className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-zinc-500">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {mockDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
          
          {/* AI Suggestion Placeholder Card */}
          <div className="p-8 rounded-3xl border-2 border-dashed border-indigo-500/20 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-indigo-500/5 transition-all">
            <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-4 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 fill-indigo-500" />
            </div>
            <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Smart Combo Suggestion</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              AI detected a 40% link between "Craft IPA" and "Beef Burgers". Create a bundle now?
            </p>
            <button className="mt-6 px-6 py-2 rounded-xl bg-indigo-500 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              Bundle Items
            </button>
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
};
