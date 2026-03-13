import React, { useState } from 'react';
import { TopAppBar } from '../components/Layout';
import { Card } from '../components/Card';
import { achievements } from '../data';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';
import { DynamicIcon } from '../components/Layout';
import { Flame, Target, Zap, Clock } from 'lucide-react';
import { useAppContext } from '../context';

const data = [
  { name: 'Mon', xp: 40 },
  { name: 'Tue', xp: 30 },
  { name: 'Wed', xp: 20 },
  { name: 'Thu', xp: 27 },
  { name: 'Fri', xp: 18 },
  { name: 'Sat', xp: 23 },
  { name: 'Sun', xp: 34 },
];

export function StatsScreen() {
  const [tab, setTab] = useState<'progress' | 'achievements'>('progress');
  const { user } = useAppContext();

  return (
    <div className="flex h-full flex-col bg-[#FCF8F8]">
      <TopAppBar title="Your Journey" />

      <div className="px-6 pt-4">
        <div className="flex rounded-2xl bg-[#F9DFDF]/50 p-1 mb-6">
          <button 
            className={cn("flex-1 rounded-xl py-2.5 text-sm font-bold transition-all", tab === 'progress' ? "bg-white text-[#3B3232] shadow-sm" : "text-[#9B8F8F]")}
            onClick={() => setTab('progress')}
          >
            Progress
          </button>
          <button 
            className={cn("flex-1 rounded-xl py-2.5 text-sm font-bold transition-all", tab === 'achievements' ? "bg-white text-[#3B3232] shadow-sm" : "text-[#9B8F8F]")}
            onClick={() => setTab('achievements')}
          >
            Achievements
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {tab === 'progress' ? (
          <div className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
               <Card variant="white" className="p-4 border-[#F9DFDF]/50">
                 <Flame className="text-orange-400 mb-2 h-6 w-6" />
                 <p className="text-2xl font-bold text-[#3B3232]">{user.streak}</p>
                 <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F] mt-1">Day Streak</p>
               </Card>
               <Card variant="white" className="p-4 border-[#F9DFDF]/50">
                 <Zap className="text-yellow-400 mb-2 h-6 w-6" />
                 <p className="text-2xl font-bold text-[#3B3232]">{user.points}</p>
                 <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F] mt-1">Total XP</p>
               </Card>
               <Card variant="white" className="p-4 border-[#F9DFDF]/50">
                 <Target className="text-[#F5AFAF] mb-2 h-6 w-6" />
                 <p className="text-2xl font-bold text-[#3B3232]">85%</p>
                 <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F] mt-1">Accuracy</p>
               </Card>
               <Card variant="white" className="p-4 border-[#F9DFDF]/50">
                 <Clock className="text-blue-400 mb-2 h-6 w-6" />
                 <p className="text-2xl font-bold text-[#3B3232]">12h</p>
                 <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F] mt-1">Time Spent</p>
               </Card>
             </div>

             <Card variant="white" className="p-5">
               <h3 className="text-[17px] font-bold text-[#3B3232] mb-6">Activity This Week</h3>
               <div className="h-48 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                     <defs>
                       <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#F5AFAF" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="#F5AFAF" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9B8F8F', fontSize: 12, fontWeight: 600 }} dy={10} />
                     <Tooltip 
                       contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', backgroundColor: '#3B3232', color: 'white' }}
                       itemStyle={{ color: 'white', fontWeight: 'bold' }}
                       cursor={{ stroke: '#F9DFDF', strokeWidth: 2, strokeDasharray: '4 4' }}
                     />
                     <Area type="monotone" dataKey="xp" stroke="#F5AFAF" strokeWidth={4} fillOpacity={1} fill="url(#colorXp)" />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
             </Card>
          </div>
        ) : (
          <div className="grid gap-4">
            {achievements.map((ach) => (
              <Card 
                key={ach.id} 
                variant={ach.unlocked ? "white" : "surface"} 
                className={cn("flex items-center p-4 transition-all duration-300", !ach.unlocked && "opacity-60 grayscale-[0.5]")}
              >
                <div className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                  ach.unlocked ? "bg-[#FBEFEF] text-[#F5AFAF]" : "bg-[#FCF8F8] text-[#9B8F8F]"
                )}>
                  <DynamicIcon name={ach.icon} size={28} />
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="font-bold text-[#3B3232]">{ach.title}</h4>
                  <p className="text-xs font-medium text-[#9B8F8F] mt-1">{ach.description}</p>
                </div>
                {!ach.unlocked && <span className="text-xs font-bold uppercase tracking-wider text-[#9B8F8F]">Locked</span>}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
