import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAppContext } from '../context';

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate('/app/home');
  };

  return (
    <div className="flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#FCF8F8] sm:h-[926px] sm:max-w-[428px] sm:rounded-[3rem] shadow-2xl mx-auto ring-1 ring-[#F9DFDF]/50">
      <div className="flex-1 overflow-y-auto pt-8 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col items-center text-center"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FBEFEF] shadow-[0_4px_16px_rgba(245,175,175,0.15)]">
            <User className="h-10 w-10 text-[#F5AFAF]" strokeWidth={2} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#3B3232]">
            {isLogin ? "Welcome back" : "Create account"}
          </h1>
          <p className="mt-2 text-[15px] text-[#9B8F8F]">
            {isLogin ? "Sign in to continue your learning journey" : "Start your path to mastery today"}
          </p>
        </motion.div>

        <Card variant="white" className="mt-10 p-6 shadow-[0_8px_30px_-5px_rgba(245,175,175,0.1)] rounded-[2rem]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="relative mb-4">
                    <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9B8F8F]" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="h-14 w-full rounded-2xl border-2 border-[#F9DFDF] bg-[#FCF8F8] pl-12 pr-4 text-base text-[#3B3232] placeholder:text-[#9B8F8F]/60 focus:border-[#F5AFAF] focus:outline-none focus:ring-4 focus:ring-[#F5AFAF]/10 transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9B8F8F]" />
              <input
                type="email"
                placeholder="Email Address"
                className="h-14 w-full rounded-2xl border-2 border-[#F9DFDF] bg-[#FCF8F8] pl-12 pr-4 text-base text-[#3B3232] placeholder:text-[#9B8F8F]/60 focus:border-[#F5AFAF] focus:outline-none focus:ring-4 focus:ring-[#F5AFAF]/10 transition-all"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9B8F8F]" />
              <input
                type="password"
                placeholder="Password"
                className="h-14 w-full rounded-2xl border-2 border-[#F9DFDF] bg-[#FCF8F8] pl-12 pr-4 text-base text-[#3B3232] placeholder:text-[#9B8F8F]/60 focus:border-[#F5AFAF] focus:outline-none focus:ring-4 focus:ring-[#F5AFAF]/10 transition-all"
              />
            </div>

            <Button size="lg" className="mt-6 w-full gap-2">
              {isLogin ? "Sign In" : "Sign Up"} <ArrowRight className="h-5 w-5" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-medium text-[#9B8F8F] hover:text-[#4A3F3F] transition-colors"
            >
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span className="text-[#F5AFAF] font-semibold">{isLogin ? "Sign Up" : "Sign In"}</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
