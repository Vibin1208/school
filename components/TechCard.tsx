import React from 'react';

interface TechCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  extraAction?: React.ReactNode;
}

export const TechCard: React.FC<TechCardProps> = ({ title, children, className = '', extraAction }) => {
  return (
    <div className={`relative bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-lg p-4 flex flex-col shadow-lg overflow-hidden group ${className}`}>
      {/* Decorative Corner Borders */}
      <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-cyan-500 rounded-tl-sm opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-cyan-500 rounded-tr-sm opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-cyan-500 rounded-bl-sm opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-cyan-500 rounded-br-sm opacity-80 group-hover:opacity-100 transition-opacity"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b border-slate-700/50 pb-2">
        <h3 className="text-lg font-bold text-cyan-100 flex items-center tracking-wide font-tech">
          <span className="w-1.5 h-4 bg-cyan-500 mr-2 rounded-sm shadow-[0_0_8px_#06b6d4]"></span>
          {title}
        </h3>
        {extraAction && <div>{extraAction}</div>}
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 w-full">
        {children}
      </div>
      
      {/* Background glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full"></div>
    </div>
  );
};
