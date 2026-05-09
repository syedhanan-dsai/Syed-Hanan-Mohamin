/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Package, 
  AlertTriangle, 
  TrendingDown, 
  RefreshCw, 
  Plus, 
  Search,
  ShoppingCart
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const inventoryItems = [
  { id: '1', name: 'Wagyu Beef Patty', stock: 42, unit: 'pcs', status: 'critical', reorderPoint: 50 },
  { id: '2', name: 'Truffle Oil', stock: 12, unit: 'liters', status: 'ok', reorderPoint: 5 },
  { id: '3', name: 'San Marzano Tomatoes', stock: 15, unit: 'cans', status: 'low', reorderPoint: 20 },
  { id: '4', name: 'Buffalo Mozzarella', stock: 8, unit: 'kg', status: 'critical', reorderPoint: 15 },
];

export const Inventory = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-(--breakpoint-2xl) mx-auto">
      <div className="lg:flex justify-between items-end gap-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight flex items-center gap-3">
            Inventory Analytics
            <Package className="w-6 h-6 text-orange-500" />
          </h2>
          <p className="text-zinc-500 mt-1">AI monitors stock levels and predicts shortages before they happen.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-sm shadow-lg shadow-orange-500/20">
             <Plus className="w-4 h-4" /> Add Stock
           </button>
           <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-zinc-600 dark:text-zinc-300 font-bold text-sm">
             <ShoppingCart className="w-4 h-4" /> Bulk Order
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Stock Value', val: '$12,450', icon: Package, color: 'text-indigo-500' },
          { label: 'Items at Risk', val: '12', icon: AlertTriangle, color: 'text-rose-500' },
          { label: 'Waste Predicted', val: '4%', icon: TrendingDown, color: 'text-emerald-500' },
        ].map((kpi, i) => (
          <div key={i} className="p-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <kpi.icon className={cn("w-5 h-5 mb-4", kpi.color)} />
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{kpi.label}</p>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">{kpi.val}</h3>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Active Stock Feed</h3>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-xl border border-black/5 dark:border-white/5">
               <Search className="w-4 h-4 text-zinc-500" />
               <input type="text" placeholder="Search SKU..." className="bg-transparent border-none outline-none text-xs text-zinc-900 dark:text-white" />
             </div>
             <button className="p-2 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 text-zinc-500">
               <RefreshCw className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest border-b border-black/5 dark:border-white/5">
                <th className="pb-4 px-4 font-bold">Item Name</th>
                <th className="pb-4 px-4 font-bold">Current Stock</th>
                <th className="pb-4 px-4 font-bold">Status</th>
                <th className="pb-4 px-4 font-bold">Reorder Point</th>
                <th className="pb-4 px-4 font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => (
                <tr key={item.id} className="group border-b border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4">
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">{item.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">SKU-{item.id}2024</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{item.stock} {item.unit}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                      item.status === 'critical' ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" : 
                      item.status === 'low' ? "bg-orange-500/10 text-orange-500 border border-orange-500/20" :
                      "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                    )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-xs text-zinc-500">{item.reorderPoint} {item.unit}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-bold uppercase hover:bg-indigo-700 transition-colors">
                      Reorder Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
