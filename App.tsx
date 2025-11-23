import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';
import { 
  LayoutDashboard, GraduationCap, Users, BookOpen, 
  Filter, Settings, Bell
} from 'lucide-react';
import { FilterLevel } from './types';
import { 
  KPI_DATA, MOCK_TREND_DATA, SCORE_DISTRIBUTION, 
  TEACHER_TITLE_DATA, TEACHER_PERFORMANCE, RESOURCE_TYPE_DATA, 
  COMPARATIVE_DATA, THEME_COLORS, TEACHER_DOUBLE_QUALIFIED_RATIO 
} from './constants';
import { TechCard } from './components/TechCard';
import { KPIGrid } from './components/KPIGrid';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterLevel>(FilterLevel.COLLEGE);
  const [time, setTime] = useState(new Date());

  // Clock effect
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour12: false });
  };
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long' });
  };

  const currentTrendData = MOCK_TREND_DATA[activeFilter];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans relative">
      
      {/* Background Tech Grid */}
      <div className="fixed inset-0 z-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      
      {/* Top Header */}
      <header className="relative z-20 bg-slate-900/80 backdrop-blur-md border-b border-cyan-900/30 px-6 py-4 flex justify-between items-center shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
               <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-white tracking-widest font-tech bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-slate-400">
                    智 教 云 脑
                </h1>
                <p className="text-xs text-cyan-400 tracking-wider">SMART VOCATIONAL EDUCATION BRAIN</p>
            </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
            <div className="flex flex-col items-end">
                 <span className="text-xl font-bold font-tech text-cyan-50">{formatTime(time)}</span>
                 <span className="text-xs text-slate-400">{formatDate(time)}</span>
            </div>
            <div className="flex gap-4">
                <button className="p-2 hover:bg-slate-800 rounded-full transition-colors relative">
                    <Bell className="w-5 h-5 text-slate-300" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>
                <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                    <Settings className="w-5 h-5 text-slate-300" />
                </button>
                <div className="w-10 h-10 rounded-full bg-slate-700 border border-slate-500 overflow-hidden">
                    <img src="https://picsum.photos/100/100" alt="Admin" className="w-full h-full object-cover" />
                </div>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 p-6 max-w-[1920px] mx-auto">
        
        {/* Row 1: KPI Cards */}
        <KPIGrid data={KPI_DATA} />

        {/* Row 2: Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            
            {/* Left: Student Analysis (Line/Area Chart) - Spans 7 columns */}
            <div className="lg:col-span-7 flex flex-col gap-6">
                <TechCard 
                    title="学生画像与积极性分析" 
                    className="h-[400px]"
                    extraAction={
                        <div className="flex bg-slate-800 rounded-md p-1 gap-1">
                            {Object.values(FilterLevel).map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setActiveFilter(level)}
                                    className={`px-3 py-1 text-xs rounded-sm transition-all ${
                                        activeFilter === level 
                                        ? 'bg-cyan-600 text-white shadow-md' 
                                        : 'text-slate-400 hover:text-white hover:bg-slate-700'
                                    }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    }
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={currentTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={THEME_COLORS.primary} stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor={THEME_COLORS.primary} stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorSec" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={THEME_COLORS.secondary} stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor={THEME_COLORS.secondary} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={THEME_COLORS.grid} vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f1f5f9' }}
                                itemStyle={{ color: '#e2e8f0' }}
                            />
                            <Legend wrapperStyle={{paddingTop: '10px'}} />
                            <Area 
                                type="monotone" 
                                dataKey="value" 
                                name="积极性指数" 
                                stroke={THEME_COLORS.primary} 
                                strokeWidth={3}
                                fillOpacity={1} 
                                fill="url(#colorValue)" 
                            />
                            <Area 
                                type="monotone" 
                                dataKey="secondaryValue" 
                                name="平均成绩" 
                                stroke={THEME_COLORS.secondary} 
                                strokeWidth={3}
                                fillOpacity={1} 
                                fill="url(#colorSec)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </TechCard>

                {/* Score Distribution (Bar Chart) */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
                    <TechCard title="各专业学生成绩分布" className="h-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={SCORE_DISTRIBUTION}>
                                <CartesianGrid strokeDasharray="3 3" stroke={THEME_COLORS.grid} vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                <Bar dataKey="value" name="人数占比(%)" radius={[4, 4, 0, 0]}>
                                    {SCORE_DISTRIBUTION.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index > 2 ? THEME_COLORS.success : index === 0 ? THEME_COLORS.danger : THEME_COLORS.primary} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </TechCard>

                    <TechCard title="综合对比分析" className="h-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={COMPARATIVE_DATA}>
                                <PolarGrid stroke={THEME_COLORS.grid} />
                                <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                <Radar name="通过率" dataKey="value" stroke={THEME_COLORS.primary} fill={THEME_COLORS.primary} fillOpacity={0.3} />
                                <Radar name="互动率" dataKey="tertiaryValue" stroke={THEME_COLORS.accent} fill={THEME_COLORS.accent} fillOpacity={0.3} />
                                <Legend />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </TechCard>
                 </div>
            </div>

            {/* Right: Faculty & Resources - Spans 5 columns */}
            <div className="lg:col-span-5 flex flex-col gap-6">
                
                {/* Faculty Structure */}
                <TechCard title="师资队伍结构概览" className="h-[350px]">
                    <div className="flex h-full">
                        {/* Donut Chart for Titles */}
                        <div className="w-1/2 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={TEACHER_TITLE_DATA}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {TEACHER_TITLE_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={[THEME_COLORS.primary, THEME_COLORS.secondary, THEME_COLORS.accent, '#cbd5e1'][index % 4]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                                <span className="block text-2xl font-bold text-white font-tech">{TEACHER_DOUBLE_QUALIFIED_RATIO}%</span>
                                <span className="text-xs text-slate-400">双师型比例</span>
                            </div>
                        </div>

                        {/* Bar Chart for Workload/Rating */}
                        <div className="w-1/2 pl-2">
                            <h4 className="text-sm text-slate-400 mb-2 text-center">授课量与评价</h4>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart layout="vertical" data={TEACHER_PERFORMANCE} margin={{top:0, left:0, right:10, bottom:20}}>
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" width={60} tick={{fontSize: 10, fill: '#94a3b8'}} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                    <Bar dataKey="value" name="课程数" stackId="a" fill={THEME_COLORS.primary} barSize={10} radius={[0, 4, 4, 0]} />
                                    <Bar dataKey="secondaryValue" name="评分" stackId="b" fill="none" /> {/* Hidden bar just for tooltip data if needed, or use a custom tooltip */}
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </TechCard>

                {/* Resource Analysis */}
                <TechCard title="全校教学资源构成" className="flex-1 h-[350px]">
                    <div className="flex flex-col h-full">
                         <div className="flex-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={RESOURCE_TYPE_DATA} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={THEME_COLORS.grid} vertical={false} />
                                    <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 11}} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" tick={{fontSize: 11}} tickLine={false} axisLine={false} />
                                    <Tooltip 
                                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                    />
                                    <Bar dataKey="value" name="资源数量" fill={THEME_COLORS.secondary} radius={[4, 4, 0, 0]}>
                                         {RESOURCE_TYPE_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={`url(#grad${index})`} />
                                        ))}
                                    </Bar>
                                    <defs>
                                        {RESOURCE_TYPE_DATA.map((entry, index) => (
                                            <linearGradient key={`grad${index}`} id={`grad${index}`} x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor={THEME_COLORS.secondary} stopOpacity={0.8}/>
                                                <stop offset="100%" stopColor={THEME_COLORS.primary} stopOpacity={0.5}/>
                                            </linearGradient>
                                        ))}
                                    </defs>
                                </BarChart>
                            </ResponsiveContainer>
                         </div>
                         
                         {/* Stats Summary Row */}
                         <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-slate-800">
                            <div className="text-center">
                                <div className="text-xs text-slate-500">视频总量</div>
                                <div className="text-lg font-bold text-cyan-400 font-tech">4.5k</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xs text-slate-500">习题总量</div>
                                <div className="text-lg font-bold text-cyan-400 font-tech">15k</div>
                            </div>
                             <div className="text-center">
                                <div className="text-xs text-slate-500">年增长</div>
                                <div className="text-lg font-bold text-emerald-400 font-tech">+12%</div>
                            </div>
                         </div>
                    </div>
                </TechCard>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
