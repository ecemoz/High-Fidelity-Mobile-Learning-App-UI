import React from 'react';
import { useNavigate } from 'react-router';
import { TopAppBar, DynamicIcon } from '../components/Layout';
import { Card } from '../components/Card';
import { topicsData } from '../data';
import { motion } from 'motion/react';
import { Search, Book, Clock } from 'lucide-react';

export function TopicsSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-[#FCF8F8]">
      <TopAppBar title="Discover Paths" />

      <div className="flex-1 overflow-y-auto px-6 pb-6 pt-4">
        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9B8F8F]" />
          <input
            type="text"
            placeholder="Search topics..."
            className="h-14 w-full rounded-2xl border-2 border-[#F9DFDF] bg-[#FCF8F8] pl-12 pr-4 text-[15px] font-medium text-[#3B3232] placeholder:text-[#9B8F8F]/60 focus:border-[#F5AFAF] focus:outline-none focus:ring-4 focus:ring-[#F5AFAF]/10 transition-all"
          />
        </div>

        <h3 className="mb-4 text-xl font-bold tracking-tight text-[#3B3232]">Learning Tracks</h3>
        
        <div className="grid gap-6">
          {topicsData.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card 
                variant="white" 
                className="group relative overflow-hidden cursor-pointer shadow-[0_8px_30px_rgba(245,175,175,0.08)] border-[#F9DFDF] hover:border-[#F5AFAF]/50 transition-colors duration-300"
                onClick={() => navigate(`/topic/${topic.id}`)}
              >
                <div 
                  className="absolute -right-8 -top-8 h-40 w-40 rounded-full opacity-10 blur-2xl transition-transform duration-500 group-hover:scale-150"
                  style={{ backgroundColor: topic.color }}
                />
                
                <div className="relative p-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm" style={{ backgroundColor: `${topic.color}20` }}>
                    <DynamicIcon name={topic.iconName} color={topic.color} size={28} />
                  </div>
                  
                  <h4 className="mb-1 text-[22px] font-bold text-[#3B3232]">{topic.title}</h4>
                  <p className="mb-6 text-[15px] font-medium text-[#9B8F8F]">{topic.subtitle}</p>
                  
                  <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#9B8F8F]">
                    <span className="flex items-center gap-1.5 bg-[#FBEFEF] px-3 py-1.5 rounded-xl text-[#3B3232]">
                      <Book size={16} className="text-[#F5AFAF]" /> {topic.modules.length} Modules
                    </span>
                    <span className="flex items-center gap-1.5 bg-[#FBEFEF] px-3 py-1.5 rounded-xl text-[#3B3232]">
                      <Clock size={16} className="text-[#F5AFAF]" /> 12h
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
