import React from 'react';
import { KPIMetric } from '../types';
import { ArrowUpRight, ArrowDownRight, Activity, Globe, Database } from 'lucide-react';

interface KPIGridProps {
  data: KPIMetric[];
}

export const KPIGrid: React.FC<KPIGridProps> = ({ data }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case '1': return <Activity className="w-8 h-8 text-cyan-400" />;
      case '2': return <Globe className="w-8 h-8 text-violet-400" />;
      case '3': return <Database className="w-8 h-8 text-emerald-400" />;
      default: return <Activity />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {data.map((item) => (
        <div key={item.id} className="relative bg-slate-800/40 border border-slate-700/50 p-6 rounded-xl flex items-center justify-between overflow-hidden">
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_3s_infinite]"></div>
            
            <div>
                <p className="text-slate-400 text-sm font-medium tracking-wider uppercase mb-1">{item.label}</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white font-tech">{item.value}</span>
                    <span className="text-sm text-slate-500">{item.unit}</span>
                </div>
            </div>

            <div className="flex flex-col items-end gap-2 z-10">
                <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700/50 shadow-[0_0_15px_rgba(0,0,0,0.3)]">
                    {getIcon(item.id)}
                </div>
                <div className={`flex items-center text-sm font-bold ${item.trendDirection === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {item.trendDirection === 'up' ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
                    {item.trend}% 同比
                </div>
            </div>
            
            {/* Bottom Glow Bar */}
            <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent ${
                item.id === '1' ? 'via-cyan-500' : item.id === '2' ? 'via-violet-500' : 'via-emerald-500'
            } to-transparent opacity-50`}></div>
        </div>
      ))}
    </div>
  );
};
