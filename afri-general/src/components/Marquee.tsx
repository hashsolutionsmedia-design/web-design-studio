"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Infinite horizontal marquee — content is duplicated once, track slides -50%. */
export function Marquee({
  children,
  className,
  fast = false,
}: {
  children: ReactNode;
  className?: string;
  fast?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)} aria-hidden="true">
      <div
        className={cn(
          "inline-flex w-max items-center",
          fast ? "animate-marquee-fast" : "animate-marquee",
        )}
      >
        <div className="inline-flex items-center">{children}</div>
        <div className="inline-flex items-center">{children}</div>
      </div>
    </div>
  );
}
