"use client";

import { motion } from "framer-motion";
import { DesignSystem } from "@/types/design-system";
import { cn } from "@/lib/utils";

interface DesignCardProps {
  system: DesignSystem;
  index: number;
  onClick: () => void;
}

export function DesignCard({ system, index, onClick }: DesignCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onClick={onClick}
      className="group relative text-left"
    >
      {/* Card Container */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-stone-200 transition-all duration-300 group-hover:border-stone-300 group-hover:shadow-xl group-hover:shadow-stone-200/50">
        {/* Gradient Preview */}
        <div
          className="h-36 w-full transition-transform duration-500 group-hover:scale-105"
          style={{ background: system.preview.gradient }}
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 h-36 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Mode Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-full backdrop-blur-sm",
              system.mode === "dark"
                ? "bg-black/40 text-white"
                : "bg-white/80 text-stone-700"
            )}
          >
            {system.mode}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-stone-900 mb-1.5 group-hover:text-orange-600 transition-colors">
            {system.name}
          </h3>
          <p className="text-sm text-stone-500 line-clamp-2 mb-4">
            {system.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {system.mood.slice(0, 2).map((m) => (
              <span
                key={m}
                className="px-2 py-0.5 text-xs bg-stone-100 text-stone-600 rounded-full"
              >
                {m}
              </span>
            ))}
            <span className="px-2 py-0.5 text-xs bg-orange-50 text-orange-600 rounded-full">
              {system.typography}
            </span>
          </div>

          {/* Hover CTA */}
          <div className="mt-4 flex items-center gap-1.5 text-sm text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity">
            <span>Click to explore</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
