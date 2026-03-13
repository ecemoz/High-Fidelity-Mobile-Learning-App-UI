import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { TopAppBar } from '../components/Layout';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ui-kit';
import { topicsData, LessonContent } from '../data';
import { useAppContext } from '../context';
import { Check, X, Award, Lightbulb, ArrowRight, Play } from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

export function LearningEngine() {
  const { topicId, lessonId } = useParams();
  const navigate = useNavigate();
  const { addPoints, incrementStreak } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Find data
  let lessonData = null;
  let topicColor = "#F5AFAF";
  for (const topic of topicsData) {
    if (topic.id === topicId) {
      topicColor = topic.color;
      for (const module of topic.modules) {
        const found = module.lessons.find(l => l.id === lessonId);
        if (found) lessonData = found;
      }
    }
  }

  if (!lessonData) return <div className="p-6 text-center text-[#9B8F8F] font-medium">Lesson not found.</div>;

  const blocks = lessonData.contentBlocks;
  const isComplete = currentStep >= blocks.length;
  const progress = isComplete ? 100 : (currentStep / blocks.length) * 100;

  const currentBlock = blocks[currentStep];

  const handleNext = () => {
    if (currentStep < blocks.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setCurrentStep(blocks.length); // Trigger result screen
      triggerConfetti();
      addPoints(50);
      incrementStreak();
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F5AFAF', '#EAA0A0', '#F9DFDF', '#3B3232']
    });
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
  };

  const renderContentBlock = (block: LessonContent) => {
    switch (block.type) {
      case 'concept':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col h-full"
          >
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FBEFEF] shadow-sm text-[#F5AFAF]">
              <Lightbulb size={40} />
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#3B3232]">{block.title}</h2>
            <div className="space-y-4">
              {block.content?.map((text, i) => (
                <p key={i} className="text-[17px] leading-relaxed text-[#9B8F8F] font-medium">{text}</p>
              ))}
            </div>
          </motion.div>
        );
      case 'example':
        return (
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, x: -20 }}
             className="flex flex-col h-full"
          >
            <h2 className="mb-6 text-[22px] font-bold text-[#3B3232]">Example: {block.title}</h2>
            <Card variant="white" className="flex-1 min-h-[300px] flex flex-col items-center justify-center p-6 bg-[#FCF8F8] border-2 border-dashed border-[#F9DFDF]">
              <div className="text-center">
                 <div className="w-full max-w-[200px] aspect-[3/4] bg-gradient-to-br from-[#F5AFAF] to-[#EAA0A0] rounded-2xl mb-4 mx-auto shadow-lg opacity-80" />
                 <p className="text-sm font-semibold uppercase tracking-widest text-[#9B8F8F]">Visual Example</p>
              </div>
            </Card>
            <div className="mt-6 space-y-4">
               {block.content?.map((text, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-[#9B8F8F] font-medium bg-[#FBEFEF] p-4 rounded-2xl">{text}</p>
              ))}
            </div>
          </motion.div>
        );
      case 'quiz':
      case 'practice':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex flex-col h-full"
          >
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBEFEF] text-[#F5AFAF]">
              <Award size={32} />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-[#3B3232]">{block.title}</h2>
            <p className="mb-8 text-[17px] font-medium text-[#9B8F8F]">{block.description}</p>
            
            <div className="space-y-4">
              {block.options?.map((option, i) => {
                const isSelected = selectedOption === i;
                const isCorrect = i === block.correctOption;
                const showStatus = isAnswered && isSelected;
                
                return (
                  <button
                    key={i}
                    onClick={() => handleOptionSelect(i)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-[1.25rem] border-2 p-5 text-left transition-all duration-300",
                      !isAnswered && "border-[#F9DFDF] bg-white hover:border-[#F5AFAF] hover:bg-[#FCF8F8]",
                      showStatus && isCorrect && "border-green-400 bg-green-50 shadow-[0_4px_20px_rgba(74,222,128,0.2)] scale-[1.02]",
                      showStatus && !isCorrect && "border-red-400 bg-red-50",
                      isAnswered && !isSelected && isCorrect && "border-green-400 bg-white",
                      isAnswered && !isSelected && !isCorrect && "border-[#F9DFDF]/50 bg-[#FCF8F8] opacity-50"
                    )}
                    disabled={isAnswered}
                  >
                    <span className={cn(
                      "text-[17px] font-bold",
                      showStatus && isCorrect ? "text-green-700" :
                      showStatus && !isCorrect ? "text-red-700" :
                      "text-[#3B3232]"
                    )}>{option}</span>
                    
                    {showStatus && isCorrect && <Check className="text-green-500" size={24} strokeWidth={3} />}
                    {showStatus && !isCorrect && <X className="text-red-500" size={24} strokeWidth={3} />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className={cn(
                   "mt-6 p-4 rounded-2xl text-[15px] font-semibold flex items-center gap-3",
                   selectedOption === block.correctOption ? "bg-green-100/50 text-green-800" : "bg-red-100/50 text-red-800"
                 )}
               >
                 {selectedOption === block.correctOption ? 
                   "Great job! That's correct." : 
                   "Not quite. Let's try to remember the core concept."}
               </motion.div>
            )}
          </motion.div>
        );
      default:
        return <div>Unsupported block type</div>;
    }
  };

  if (isComplete) {
    return (
      <div className="flex h-[100dvh] flex-col items-center justify-center bg-[#FCF8F8] p-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
          className="mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-[#F5AFAF] to-[#EAA0A0] shadow-[0_20px_60px_-15px_rgba(245,175,175,0.6)]"
        >
          <Award className="h-20 w-20 text-white" strokeWidth={1.5} />
        </motion.div>
        <h1 className="mb-4 text-4xl font-black tracking-tight text-[#3B3232]">Lesson Complete!</h1>
        <p className="mb-12 text-lg font-medium text-[#9B8F8F]">You've successfully finished "{lessonData.title}".</p>
        
        <div className="flex gap-4 w-full px-4">
           <Card variant="white" className="flex-1 py-4 flex flex-col items-center">
             <span className="text-[#9B8F8F] text-xs font-bold uppercase tracking-wider mb-1">XP Earned</span>
             <span className="text-2xl font-bold text-[#F5AFAF]">+50</span>
           </Card>
           <Card variant="white" className="flex-1 py-4 flex flex-col items-center">
             <span className="text-[#9B8F8F] text-xs font-bold uppercase tracking-wider mb-1">Accuracy</span>
             <span className="text-2xl font-bold text-[#3B3232]">100%</span>
           </Card>
        </div>

        <div className="mt-12 w-full px-4">
          <Button size="lg" className="w-full text-lg shadow-[0_8px_30px_rgba(245,175,175,0.3)]" onClick={() => navigate(`/topic/${topicId}`)}>
            Continue Path
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-[#FCF8F8]">
      <div className="pt-8 px-6 pb-2 bg-[#FCF8F8]">
        <div className="flex items-center justify-between h-14">
          <button onClick={() => navigate(-1)} className="text-[#9B8F8F] hover:text-[#3B3232] font-semibold text-sm">
            <X size={24} />
          </button>
          <ProgressBar progress={progress} className="w-48 bg-[#F9DFDF]" colorClass={`bg-[${topicColor}]`} />
          <div className="w-6" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <AnimatePresence mode="wait">
          {renderContentBlock(currentBlock)}
        </AnimatePresence>
      </div>

      <div className="p-6 pb-8 bg-gradient-to-t from-[#FCF8F8] via-[#FCF8F8] to-transparent">
        <Button 
          size="lg" 
          className="w-full text-lg shadow-[0_8px_25px_rgba(245,175,175,0.25)]" 
          onClick={handleNext}
          disabled={(currentBlock.type === 'quiz' || currentBlock.type === 'practice') && !isAnswered}
        >
          {isAnswered ? "Continue" : "Check Answer"}
        </Button>
      </div>
    </div>
  );
}
