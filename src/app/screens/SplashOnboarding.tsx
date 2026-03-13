import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import { Sparkles, Palette, Smartphone, BookOpen } from 'lucide-react';

const onboardingSteps = [
  {
    title: "Master New Skills",
    description: "Dive into bite-sized lessons designed for deep understanding and long-term retention.",
    icon: BookOpen,
    color: "bg-[#F5AFAF]"
  },
  {
    title: "Beautiful Interface Design",
    description: "Learn UI design principles through interactive examples and visual breakdowns.",
    icon: Palette,
    color: "bg-[#EAA0A0]"
  },
  {
    title: "Flutter Development",
    description: "Write code, understand state management, and build real-world mobile applications.",
    icon: Smartphone,
    color: "bg-[#D88989]"
  }
];

export function SplashOnboarding() {
  const [stage, setStage] = useState<'splash' | 'onboarding'>('splash');
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage('onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(prev => prev + 1);
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FCF8F8] sm:h-[926px] sm:max-w-[428px] sm:rounded-[3rem] shadow-2xl mx-auto ring-1 ring-[#F9DFDF]/50">
      <AnimatePresence mode="wait">
        {stage === 'splash' ? (
          <motion.div
            key="splash"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col items-center justify-center bg-[#FBEFEF]"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 z-0 flex items-center justify-center opacity-10"
            >
              <div className="h-64 w-64 rounded-full border-[40px] border-[#F5AFAF] blur-3xl mix-blend-multiply" />
              <div className="h-64 w-64 translate-x-12 translate-y-12 rounded-full border-[40px] border-[#D88989] blur-3xl mix-blend-multiply" />
            </motion.div>
            
            <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#F5AFAF] shadow-[0_8px_30px_rgba(245,175,175,0.4)]">
              <Sparkles className="h-10 w-10 text-white" strokeWidth={2.5} />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-3xl font-bold tracking-tight text-[#3B3232]"
            >
              Lumi
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-2 text-[#9B8F8F]"
            >
              Learn beautifully.
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex h-full flex-col"
          >
            <div className="flex justify-end p-6 pt-8">
              <button 
                onClick={() => navigate('/auth')}
                className="text-sm font-semibold text-[#9B8F8F] active:opacity-50"
              >
                Skip
              </button>
            </div>

            <div className="flex-1 px-8 pb-12 pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <div className={cn(
                    "mb-12 flex h-48 w-48 items-center justify-center rounded-full shadow-[0_20px_60px_-15px_rgba(245,175,175,0.4)]",
                    onboardingSteps[step].color
                  )}>
                    {React.createElement(onboardingSteps[step].icon, {
                      className: "h-20 w-20 text-white",
                      strokeWidth: 1.5
                    })}
                  </div>
                  <h2 className="mb-4 text-3xl font-bold leading-tight text-[#3B3232]">
                    {onboardingSteps[step].title}
                  </h2>
                  <p className="px-4 text-[17px] leading-relaxed text-[#9B8F8F]">
                    {onboardingSteps[step].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-8 pb-12 pt-6">
              <div className="mb-8 flex justify-center gap-2">
                {onboardingSteps.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === step ? "w-8 bg-[#F5AFAF]" : "w-2 bg-[#F9DFDF]"
                    )}
                  />
                ))}
              </div>
              <Button size="lg" className="w-full" onClick={handleNext}>
                {step === onboardingSteps.length - 1 ? "Get Started" : "Continue"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
