"use client";

import { cn } from "@/lib/utils";

interface FrequencyBarsProps {
  count?: number;
  className?: string;
  barClassName?: string;
  animated?: boolean;
}

const defaultHeights = [40, 70, 55, 90, 35, 65, 80, 45, 75, 50, 85, 60];

export function FrequencyBars({
  count = 12,
  className,
  barClassName,
  animated = true,
}: FrequencyBarsProps) {
  const heights = defaultHeights.slice(0, count);

  return (
    <div className={cn("flex items-end gap-[3px]", className)} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[3px] rounded-full bg-secondary",
            animated && "frequency-bar",
            barClassName
          )}
          style={{
            height: `${h}%`,
            animationDelay: animated ? `${i * 0.08}s` : undefined,
            maxHeight: "16px",
          }}
        />
      ))}
    </div>
  );
}
