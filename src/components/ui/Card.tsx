import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-[32px] border border-white/10 shadow-[0_20px_60px_rgba(3,7,18,0.36)]",
        className,
      )}
      {...props}
    />
  );
}
