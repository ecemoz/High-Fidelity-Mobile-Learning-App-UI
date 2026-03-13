import React from 'react';
import { useNavigate } from 'react-router';
import { TopAppBar, DynamicIcon } from '../components/Layout';
import { Avatar, CircularProgress, ProgressBar, Badge } from '../components/ui-kit';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAppContext } from '../context';
import { topicsData } from '../data';
import { Flame, Bell, Play, Target, ChevronRight } from 'lucide-react';

export function HomeDashboard() {
  const { user } = useAppContext();
  const navigate = useNavigate();
  const topTopic = topicsData[0]; // Active topic

  return (
    <div className="flex h-full flex-col bg-[#FCF8F8]">
      <TopAppBar 
        action={
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FBEFEF] text-[#4A3F3F]">
            <Bell size={20} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#F5AFAF]" />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-6 pb-6 pt-2">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[15px] font-medium text-[#9B8F8F]">Hello, {user.name} 👋</p>
            <h2 className="text-2xl font-bold tracking-tight text-[#3B3232]">Ready to learn?</h2>
          </div>
          <Avatar src={user.avatar} size={52} />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card variant="surface" className="flex items-center gap-4 p-4 rounded-3xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCF8F8] shadow-[0_4px_12px_rgba(245,175,175,0.15)]">
              <Flame className="h-6 w-6 text-orange-400" fill="currentColor" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F]">Streak</p>
              <p className="text-lg font-bold text-[#3B3232]">{user.streak} days</p>
            </div>
          </Card>
          
          <Card variant="surface" className="flex items-center gap-4 p-4 rounded-3xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCF8F8] shadow-[0_4px_12px_rgba(245,175,175,0.15)]">
              <Target className="h-6 w-6 text-[#F5AFAF]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B8F8F]">Points</p>
              <p className="text-lg font-bold text-[#3B3232]">{user.points}</p>
            </div>
          </Card>
        </div>

        {/* Continue Learning */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#3B3232]">Continue Learning</h3>
            <button className="text-sm font-semibold text-[#F5AFAF]" onClick={() => navigate('/app/topics')}>View all</button>
          </div>
          
          <Card variant="elevated" className="overflow-hidden relative group cursor-pointer border-0 shadow-[0_12px_40px_rgba(245,175,175,0.15)] bg-gradient-to-br from-[#FCF8F8] to-[#FBEFEF]" onClick={() => navigate(`/topic/${topTopic.id}`)}>
            <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 translate-x-4 -translate-y-4">
               {/* Decorative background shape */}
               <div className="w-32 h-32 rounded-full bg-[#F5AFAF] mix-blend-multiply blur-xl" />
            </div>
            <div className="relative p-6">
              <div className="flex items-start justify-between mb-4">
                <Badge variant="default" className="bg-[#F9DFDF]">In Progress</Badge>
                <CircularProgress progress={topTopic.progress} size={44} strokeWidth={4} />
              </div>
              <h4 className="text-[22px] font-bold text-[#3B3232] mb-1">{topTopic.title}</h4>
              <p className="text-sm font-medium text-[#9B8F8F] mb-6">Module 1: Visual Hierarchy</p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex-1 mr-4">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#9B8F8F] mb-2">
                    <span>Lesson 3 of 5</span>
                    <span>{topTopic.progress}%</span>
                  </div>
                  <ProgressBar progress={topTopic.progress} />
                </div>
                <Button size="icon" className="shrink-0 shadow-[0_8px_20px_rgba(245,175,175,0.3)]">
                  <Play className="h-5 w-5 ml-1" fill="currentColor" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Explore Path */}
        <div>
          <h3 className="text-lg font-bold text-[#3B3232] mb-4">Explore Paths</h3>
          <div className="space-y-4">
            {topicsData.map(topic => (
              <Card 
                key={topic.id} 
                variant="white" 
                className="flex items-center p-4 cursor-pointer hover:bg-[#FBEFEF] transition-colors shadow-sm"
                onClick={() => navigate(`/topic/${topic.id}`)}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm" style={{ backgroundColor: `${topic.color}20` }}>
                  <DynamicIcon name={topic.iconName} color={topic.color} size={28} />
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="font-bold text-[#3B3232]">{topic.title}</h4>
                  <p className="text-xs font-medium text-[#9B8F8F] mt-1">{topic.modules.length} modules</p>
                </div>
                <ChevronRight className="h-5 w-5 text-[#9B8F8F]" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
