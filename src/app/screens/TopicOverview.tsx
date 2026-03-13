import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { TopAppBar, DynamicIcon } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar, Badge } from '../components/ui-kit';
import { topicsData, Module, Lesson } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Lock, CheckCircle2, ChevronDown, Award } from 'lucide-react';
import { cn } from '../lib/utils';

export function TopicOverview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const topic = topicsData.find(t => t.id === id);

  if (!topic) return <div>Topic not found</div>;

  return (
    <div className="flex h-[100dvh] flex-col bg-[#FCF8F8]">
      <TopAppBar showBack transparent />

      <div className="flex-1 overflow-y-auto pb-8">
        {/* Header Section */}
        <div className="px-6 pb-8 pt-4">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl shadow-[0_8px_30px_rgba(245,175,175,0.2)]" style={{ backgroundColor: `${topic.color}20` }}>
            <DynamicIcon name={topic.iconName} color={topic.color} size={36} />
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-[#3B3232]">{topic.title}</h1>
          <p className="mb-6 text-[15px] leading-relaxed text-[#9B8F8F]">{topic.description}</p>
          
          <div className="flex items-center gap-4 text-sm font-semibold text-[#3B3232]">
            <div className="flex-1">
              <div className="mb-2 flex justify-between uppercase tracking-wider text-xs text-[#9B8F8F]">
                <span>Overall Progress</span>
                <span>{topic.progress}%</span>
              </div>
              <ProgressBar progress={topic.progress} />
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FBEFEF]">
              <Award className="h-6 w-6 text-[#F5AFAF]" />
            </div>
          </div>
        </div>

        {/* Modules Section */}
        <div className="bg-[#FCF8F8] px-6 py-6">
          <h2 className="mb-6 text-xl font-bold text-[#3B3232]">Syllabus</h2>
          <div className="space-y-4">
            {topic.modules.map((module, index) => (
              <ModuleAccordion key={module.id} module={module} isOpen={index === 0} onLessonSelect={(lessonId) => navigate(`/learn/${topic.id}/${lessonId}`)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleAccordion({ module, isOpen: initialOpen, onLessonSelect }: { module: Module; isOpen: boolean; onLessonSelect: (id: string) => void }) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <Card variant="white" className="overflow-hidden border-[#F9DFDF]/60 shadow-[0_4px_16px_rgba(245,175,175,0.06)]">
      <button 
        className="flex w-full items-center justify-between p-5 text-left active:bg-[#FBEFEF]/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="pr-4">
          <h3 className="mb-1 text-[17px] font-bold text-[#3B3232]">{module.title}</h3>
          <p className="text-[13px] font-medium text-[#9B8F8F]">{module.description}</p>
        </div>
        <ChevronDown className={cn("h-5 w-5 shrink-0 text-[#9B8F8F] transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#F9DFDF]/40 p-2">
              {module.lessons.map((lesson, idx) => (
                <div 
                  key={lesson.id} 
                  className={cn(
                    "flex items-center gap-4 rounded-2xl p-3 transition-colors",
                    lesson.status === 'locked' ? "opacity-60" : "cursor-pointer hover:bg-[#FBEFEF]",
                    lesson.status === 'available' && "bg-[#FBEFEF]/30"
                  )}
                  onClick={() => lesson.status !== 'locked' && onLessonSelect(lesson.id)}
                >
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    lesson.status === 'completed' ? "bg-[#F5AFAF] text-white" : 
                    lesson.status === 'available' ? "border-2 border-[#F5AFAF] text-[#F5AFAF] bg-white" :
                    "bg-[#F9DFDF] text-[#9B8F8F]"
                  )}>
                    {lesson.status === 'completed' && <CheckCircle2 size={20} />}
                    {lesson.status === 'available' && <Play size={18} className="ml-0.5" fill="currentColor" />}
                    {lesson.status === 'locked' && <Lock size={18} />}
                  </div>
                  
                  <div className="flex-1">
                    <p className={cn("text-[15px] font-bold", lesson.status === 'locked' ? "text-[#9B8F8F]" : "text-[#3B3232]")}>
                      {lesson.title}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F] mt-0.5">{lesson.duration} • {lesson.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
