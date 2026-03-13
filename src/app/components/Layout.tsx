import React from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router';
import { Home, Compass, BarChart2, User, ChevronLeft, icons } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function MobileLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50/50 sm:py-6">
      <div className="relative flex h-[100dvh] w-full max-w-[428px] flex-col overflow-hidden bg-[#FCF8F8] shadow-2xl ring-1 ring-[#F9DFDF]/50 sm:h-[926px] sm:min-h-0 sm:rounded-[3rem]">
        {/* Dynamic content area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth pb-24 relative z-0">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 z-50 rounded-t-[2.5rem] bg-[#FCF8F8]/90 px-6 pb-6 pt-2 shadow-[0_-10px_40px_rgba(245,175,175,0.15)] backdrop-blur-xl border-t border-[#F9DFDF]/30">
          <ul className="flex items-center justify-between pb-4">
            {[
              { to: '/app/home', icon: Home, label: 'Home' },
              { to: '/app/topics', icon: Compass, label: 'Discover' },
              { to: '/app/progress', icon: BarChart2, label: 'Progress' },
              { to: '/app/profile', icon: User, label: 'Profile' },
            ].map((item) => (
              <li key={item.to} className="w-1/4">
                <NavLink
                  to={item.to}
                  className={({ isActive }) => cn(
                    "flex flex-col items-center justify-center gap-1.5 py-3 transition-all",
                    isActive ? "text-[#F5AFAF]" : "text-[#9B8F8F] hover:text-[#4A3F3F]"
                  )}
                >
                  {({ isActive }) => (
                    <>
                      <div className="relative flex h-8 w-8 items-center justify-center">
                        <item.icon
                          className={cn("h-6 w-6 transition-all duration-300", isActive && "stroke-[2.5px] scale-110")}
                        />
                      </div>
                      <span className={cn("text-[10px] font-semibold transition-all duration-300", isActive ? "opacity-100" : "opacity-0 h-0")}>
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function TopAppBar({ title, showBack = false, action, transparent = false }: { title?: string; showBack?: boolean; action?: React.ReactNode; transparent?: boolean }) {
  const navigate = useNavigate();
  return (
    <div className={cn(
      "sticky top-0 z-40 flex h-16 w-full items-center justify-between px-6 pt-4",
      transparent ? "bg-transparent" : "bg-[#FCF8F8]/90 backdrop-blur-md border-b border-[#F9DFDF]/30"
    )}>
      <div className="flex w-12 items-center justify-start">
        {showBack && (
          <button 
            onClick={() => navigate(-1)} 
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBEFEF] text-[#4A3F3F] transition-transform active:scale-95"
          >
            <ChevronLeft size={20} className="mr-0.5" />
          </button>
        )}
      </div>
      {title && <h1 className="text-lg font-bold text-[#3B3232]">{title}</h1>}
      <div className="flex w-12 items-center justify-end">
        {action}
      </div>
    </div>
  );
}

export const DynamicIcon = ({ name, color, size, className }: { name: string, color?: string, size?: number, className?: string }) => {
  const Icon = (icons as any)[name];
  return Icon ? <Icon color={color} size={size} className={className} /> : null;
};
