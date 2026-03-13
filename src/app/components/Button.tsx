import * as React from "react"
import { cn } from "../lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "muted"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-base font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5AFAF] disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          {
            "bg-[#F5AFAF] text-white shadow-[0_4px_16px_rgba(245,175,175,0.4)] hover:bg-[#EAA0A0]": variant === "default",
            "bg-[#F9DFDF] text-[#4A3F3F] hover:bg-[#EACCCC]": variant === "secondary",
            "border-2 border-[#F9DFDF] bg-transparent hover:bg-[#FCF8F8] text-[#4A3F3F]": variant === "outline",
            "hover:bg-[#F9DFDF] text-[#4A3F3F]": variant === "ghost",
            "bg-[#FCF8F8] text-[#9B8F8F] border border-[#F9DFDF]": variant === "muted",
            "h-14 px-6 py-3": size === "default",
            "h-10 rounded-xl px-4 text-sm": size === "sm",
            "h-16 rounded-[28px] px-8 text-lg": size === "lg",
            "h-12 w-12 rounded-full": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
