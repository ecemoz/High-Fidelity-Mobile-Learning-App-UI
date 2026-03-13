import * as React from "react"
import { cn } from "../lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "surface" | "white" | "elevated" }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-3xl border border-[#F9DFDF]/50 bg-[#FBEFEF] text-[#3B3232] shadow-sm",
      {
        "bg-[#FBEFEF]": variant === "default",
        "bg-[#F9DFDF]": variant === "surface",
        "bg-[#FCF8F8]": variant === "white",
        "bg-[#FCF8F8] shadow-[0_8px_30px_rgb(245,175,175,0.12)] border-[#F5AFAF]/20": variant === "elevated"
      },
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

export { Card }
