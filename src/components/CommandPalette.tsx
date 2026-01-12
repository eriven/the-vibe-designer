"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { DesignSystem } from "@/types/design-system";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (system: DesignSystem) => void;
  designSystems: DesignSystem[];
}

export function CommandPalette({ isOpen, onClose, onSelect, designSystems }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filtered = designSystems.filter((system) => {
    const searchLower = query.toLowerCase();
    return (
      system.name.toLowerCase().includes(searchLower) ||
      system.description.toLowerCase().includes(searchLower) ||
      system.tags.some((tag) => tag.includes(searchLower)) ||
      system.mood.some((m) => m.toLowerCase().includes(searchLower)) ||
      system.useCase.some((u) => u.toLowerCase().includes(searchLower))
    );
  });

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((i) => (i + 1) % filtered.length);
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
          break;
        case "Enter":
          e.preventDefault();
          if (filtered[selectedIndex]) {
            onSelect(filtered[selectedIndex]);
            onClose();
          }
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    },
    [isOpen, filtered, selectedIndex, onSelect, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-full max-w-2xl z-50"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-stone-100">
                <Search className="w-5 h-5 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search design systems..."
                  autoFocus
                  className="flex-1 text-lg bg-transparent outline-none placeholder:text-stone-400"
                />
                <kbd className="px-2 py-1 text-xs bg-stone-100 text-stone-500 rounded-md font-medium">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[400px] overflow-y-auto">
                {filtered.length === 0 ? (
                  <div className="px-5 py-12 text-center">
                    <Sparkles className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                    <p className="text-stone-500">No design systems found</p>
                    <p className="text-sm text-stone-400 mt-1">
                      Try searching for &quot;dark&quot;, &quot;minimal&quot;, or &quot;playful&quot;
                    </p>
                  </div>
                ) : (
                  <div className="p-2">
                    {filtered.map((system, index) => (
                      <button
                        key={system.id}
                        onClick={() => {
                          onSelect(system);
                          onClose();
                        }}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={cn(
                          "w-full flex items-center gap-4 p-3 rounded-xl transition-colors text-left",
                          selectedIndex === index
                            ? "bg-orange-50"
                            : "hover:bg-stone-50"
                        )}
                      >
                        {/* Preview */}
                        <div
                          className="w-12 h-12 rounded-lg flex-shrink-0"
                          style={{ background: system.preview.gradient }}
                        />

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3
                              className={cn(
                                "font-medium truncate",
                                selectedIndex === index
                                  ? "text-orange-700"
                                  : "text-stone-900"
                              )}
                            >
                              {system.name}
                            </h3>
                            <span
                              className={cn(
                                "px-1.5 py-0.5 text-xs rounded-full",
                                system.mode === "dark"
                                  ? "bg-stone-800 text-white"
                                  : "bg-stone-100 text-stone-600"
                              )}
                            >
                              {system.mode}
                            </span>
                          </div>
                          <p className="text-sm text-stone-500 truncate">
                            {system.description}
                          </p>
                        </div>

                        {/* Arrow */}
                        <ArrowRight
                          className={cn(
                            "w-4 h-4 flex-shrink-0 transition-colors",
                            selectedIndex === index
                              ? "text-orange-500"
                              : "text-stone-300"
                          )}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-stone-100 bg-stone-50 flex items-center gap-4 text-xs text-stone-500">
                <div className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 bg-white rounded border border-stone-200 font-mono">
                    ↑↓
                  </kbd>
                  <span>Navigate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 bg-white rounded border border-stone-200 font-mono">
                    ↵
                  </kbd>
                  <span>Select</span>
                </div>
                <div className="flex items-center gap-1.5 ml-auto">
                  <Command className="w-3 h-3" />
                  <span>K to open anytime</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
