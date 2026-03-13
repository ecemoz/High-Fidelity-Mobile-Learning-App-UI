import React from "react"
import { cn } from "../lib/utils"
import { LucideIcon } from "lucide-react"

export function ProgressBar({ 
  progress, 
  className,
  colorClass = "bg-[#F5AFAF]"
}: { 
  progress: number; 
  className?: string;
  colorClass?: string;
}) {
  return (
    <div className={cn("h-3 w-full overflow-hidden rounded-full bg-[#F9DFDF]", className)}>
      <div
        className={cn("h-full transition-all duration-500 ease-in-out", colorClass)}
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export function CircularProgress({ 
  progress, 
  size = 60, 
  strokeWidth = 6,
  color = "#F5AFAF"
}: { 
  progress: number; 
  size?: number; 
  strokeWidth?: number;
  color?: string;
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="absolute inset-0 transform -rotate-90" width={size} height={size}>
        <circle
          className="text-[#F9DFDF]"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="transition-all duration-1000 ease-out"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke={color}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <span className="text-xs font-semibold text-[#4A3F3F]">{Math.round(progress)}%</span>
    </div>
  )
}

export function Badge({ 
  children, 
  variant = "default",
  icon: Icon
}: { 
  children: React.ReactNode; 
  variant?: "default" | "success" | "warning";
  icon?: LucideIcon;
}) {
  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
      {
        "bg-[#F5AFAF]/20 text-[#D88989]": variant === "default",
        "bg-green-100 text-green-700": variant === "success",
        "bg-orange-100 text-orange-700": variant === "warning"
      }
    )}>
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </div>
  )
}

export function Avatar({ src, size = 48, className }: { src?: string; size?: number; className?: string }) {
  return (
    <div 
      className={cn("overflow-hidden rounded-full border-2 border-[#FBEFEF] bg-[#F9DFDF]", className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt="Avatar" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#F5AFAF] text-white">
          <span className="text-lg font-bold">M</span>
        </div>
      )}
    </div>
  )
}
