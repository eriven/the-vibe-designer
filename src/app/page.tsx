"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Sparkles, Filter, X, Shuffle, Loader2 } from "lucide-react";
import { DesignSystem, moods } from "@/types/design-system";
import { useDesignSystems } from "@/hooks/useDesignSystems";
import { CommandPalette } from "@/components/CommandPalette";
import { FullScreenPreview } from "@/components/FullScreenPreview";
import { DesignCard } from "@/components/DesignCard";
import { StyleRemixer } from "@/components/StyleRemixer";
import { cn } from "@/lib/utils";

export default function Home() {
  const { systems: designSystems, loading } = useDesignSystems();
  const [commandOpen, setCommandOpen] = useState(false);
  const [remixerOpen, setRemixerOpen] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState<DesignSystem | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "light" | "dark">("all");
  const [activeMood, setActiveMood] = useState<string | null>(null);

  // Keyboard shortcut for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredSystems = designSystems.filter((system) => {
    if (activeFilter !== "all" && system.mode !== activeFilter) return false;
    if (activeMood && !system.mood.includes(activeMood)) return false;
    return true;
  });

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* Subtle Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-stone-50 via-orange-50/30 to-amber-50/20" />

      {/* Content */}
      <div className="relative">
        {/* Hero Section */}
        <section className="px-6 pt-12 pb-16 max-w-6xl mx-auto">
          {/* Nav */}
          <nav className="flex items-center justify-between mb-24">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/20" />
              <span className="text-xl font-semibold tracking-tight text-stone-800">the vibe designer</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setRemixerOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-orange-600 bg-orange-50 border border-orange-200 rounded-xl hover:bg-orange-100 hover:border-orange-300 transition-all"
              >
                <Shuffle className="w-4 h-4" />
                <span>Remix</span>
              </button>
              <a
                href="https://x.com/0xRizzler"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
              >
                Twitter
              </a>
              <button
                onClick={() => setCommandOpen(true)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-stone-600 bg-white border border-stone-200 rounded-xl hover:border-stone-300 hover:shadow-sm transition-all"
              >
                <Command className="w-4 h-4" />
                <span>Search</span>
                <kbd className="px-1.5 py-0.5 text-[10px] bg-stone-100 text-stone-500 rounded-md font-medium">⌘K</kbd>
              </button>
            </div>
          </nav>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 text-sm bg-gradient-to-r from-orange-100 to-amber-100 border border-orange-200/50 rounded-full text-orange-700">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">AI-Ready Design Systems</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6 leading-[1.08] text-stone-900">
              Ship beautiful interfaces{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500">
                in minutes
              </span>
            </h1>
            <p className="text-xl text-stone-500 mb-10 leading-relaxed max-w-2xl">
              Curated design system prompts for AI assistants. Copy, paste, and watch your
              ideas transform into polished, production-ready UIs.
            </p>

            {/* Search Trigger */}
            <button
              onClick={() => setCommandOpen(true)}
              className="group flex items-center gap-4 w-full max-w-xl p-4 bg-white border border-stone-200 rounded-2xl hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/50 transition-all"
            >
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 group-hover:from-orange-200 group-hover:to-amber-200 transition-colors">
                <Command className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-stone-600 font-medium">Search design systems...</p>
                <p className="text-sm text-stone-400 mt-0.5">
                  Try "dark saas", "minimal", "playful startup"
                </p>
              </div>
              <kbd className="px-2.5 py-1 text-xs text-stone-500 bg-stone-100 rounded-lg font-medium">
                ⌘K
              </kbd>
            </button>
          </motion.div>
        </section>

        {/* Filters */}
        <section className="sticky top-0 z-40 bg-stone-50/80 backdrop-blur-xl border-b border-stone-200/80">
          <div className="px-6 py-4 max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center gap-3">
              {/* Mode Filter */}
              <div className="flex items-center gap-1 p-1 bg-white border border-stone-200 rounded-xl">
                {(["all", "light", "dark"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setActiveFilter(mode)}
                    className={cn(
                      "px-4 py-1.5 text-sm font-medium rounded-lg transition-all",
                      activeFilter === mode
                        ? "bg-stone-900 text-white shadow-sm"
                        : "text-stone-500 hover:text-stone-700 hover:bg-stone-50"
                    )}
                  >
                    {mode === "all" ? "All" : mode === "light" ? "☀️ Light" : "🌙 Dark"}
                  </button>
                ))}
              </div>

              {/* Mood Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-4 h-4 text-stone-400 mr-1" />
                {moods.map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setActiveMood(activeMood === mood ? null : mood)}
                    className={cn(
                      "px-3.5 py-1.5 text-xs font-medium rounded-full transition-all",
                      activeMood === mood
                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                        : "bg-white border border-stone-200 text-stone-600 hover:border-orange-300 hover:text-orange-600"
                    )}
                  >
                    {mood}
                  </button>
                ))}
                {activeMood && (
                  <button
                    onClick={() => setActiveMood(null)}
                    className="p-1.5 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Design Systems Grid */}
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-stone-500 font-medium">
              {loading ? "Loading..." : `${filteredSystems.length} design system${filteredSystems.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
              <p className="text-stone-500">Loading design systems...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSystems.map((system, index) => (
                <DesignCard
                  key={system.id}
                  system={system}
                  index={index}
                  onClick={() => setSelectedSystem(system)}
                />
              ))}
            </div>
          )}

          {!loading && filteredSystems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-stone-500">No design systems match your filters</p>
              <button
                onClick={() => {
                  setActiveFilter("all");
                  setActiveMood(null);
                }}
                className="mt-4 text-sm text-orange-600 hover:text-orange-500 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="px-6 py-16 border-t border-stone-200 bg-white/50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500" />
              <span className="text-sm font-semibold text-stone-700">the vibe designer</span>
            </div>
            <p className="text-sm text-stone-400">
              Built with ♥ for the AI-powered future of design
            </p>
          </div>
        </footer>
      </div>

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelect={setSelectedSystem}
        designSystems={designSystems}
      />

      {/* Style Remixer */}
      <StyleRemixer
        isOpen={remixerOpen}
        onClose={() => setRemixerOpen(false)}
        designSystems={designSystems}
      />

      {/* Full Screen Preview */}
      <AnimatePresence>
        {selectedSystem && (
          <FullScreenPreview
            system={selectedSystem}
            onClose={() => setSelectedSystem(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
