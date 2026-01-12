"use client";

import { motion } from "framer-motion";
import { X, Copy, Check, Palette, Type, Layout, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { DesignSystem } from "@/types/design-system";
import { loadFont } from "@/hooks/useDesignSystems";
import { cn } from "@/lib/utils";

interface FullScreenPreviewProps {
  system: DesignSystem;
  onClose: () => void;
}

export function FullScreenPreview({ system, onClose }: FullScreenPreviewProps) {
  const [copiedCursor, setCopiedCursor] = useState(false);
  const [copiedFigma, setCopiedFigma] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "cursor" | "figma">("preview");
  const [fontLoaded, setFontLoaded] = useState(false);

  // Load Google Font dynamically using shared utility
  useEffect(() => {
    loadFont(system.font.google).then(() => setFontLoaded(true));
  }, [system.font.google]);

  const copyCursorPrompt = async () => {
    await navigator.clipboard.writeText(system.prompt.cursor);
    setCopiedCursor(true);
    setTimeout(() => setCopiedCursor(false), 2000);
  };

  const copyFigmaPrompt = async () => {
    await navigator.clipboard.writeText(system.prompt.figma);
    setCopiedFigma(true);
    setTimeout(() => setCopiedFigma(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-white"
    >
      {/* Content */}
      <div className="relative h-full flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-10 h-10 rounded-xl"
              style={{ background: system.preview.gradient }}
            />
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{system.name}</h1>
              <p className="text-sm text-gray-500">{system.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tab Buttons */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab("preview")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-all",
                  activeTab === "preview"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveTab("cursor")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-all",
                  activeTab === "cursor"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Cursor Prompt
              </button>
              <button
                onClick={() => setActiveTab("figma")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-all",
                  activeTab === "figma"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Figma Prompt
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === "preview" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full overflow-y-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                {/* Left: Visual Preview */}
                <div
                  className="p-8 flex items-center justify-center"
                  style={{ background: system.preview.gradient }}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-md"
                  >
                    {/* Preview Card */}
                    <div
                      className="rounded-2xl p-8 shadow-2xl"
                      style={{
                        backgroundColor: system.colors.background,
                        fontFamily: fontLoaded ? system.font.heading : "system-ui",
                      }}
                    >
                      <div className="space-y-6">
                        <div>
                          <h2
                            className="text-2xl font-bold mb-2"
                            style={{ color: system.colors.foreground }}
                          >
                            {system.name}
                          </h2>
                          <p style={{ color: system.colors.secondary }}>
                            {system.description}
                          </p>
                        </div>

                        <div className="flex gap-3">
                          <button
                            className="px-5 py-2.5 rounded-lg font-medium text-white transition-transform hover:scale-105"
                            style={{ backgroundColor: system.colors.accent }}
                          >
                            Primary Action
                          </button>
                          <button
                            className="px-5 py-2.5 rounded-lg font-medium border transition-transform hover:scale-105"
                            style={{
                              borderColor: system.colors.accent,
                              color: system.colors.accent,
                            }}
                          >
                            Secondary
                          </button>
                        </div>

                        <div
                          className="h-px w-full"
                          style={{ backgroundColor: system.colors.secondary + "33" }}
                        />

                        <div className="grid grid-cols-3 gap-4 text-center">
                          {["Users", "Projects", "Revenue"].map((label, i) => (
                            <div key={label}>
                              <div
                                className="text-2xl font-bold"
                                style={{ color: system.colors.accent }}
                              >
                                {["2.4K", "847", "$12K"][i]}
                              </div>
                              <div
                                className="text-sm"
                                style={{ color: system.colors.secondary }}
                              >
                                {label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right: Details */}
                <div className="p-6 overflow-y-auto bg-gray-50">
                  <div className="space-y-6 max-w-lg mx-auto">
                    {/* Typography */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-2 mb-4">
                        <Type className="w-5 h-5 text-blue-500" />
                        <h3 className="font-semibold text-gray-900">Typography</h3>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Heading Font</span>
                          <span className="font-medium text-gray-900">{system.font.heading}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Body Font</span>
                          <span className="font-medium text-gray-900">{system.font.body}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Type</span>
                          <span className="px-2 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                            {system.typography}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Colors */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-2 mb-4">
                        <Palette className="w-5 h-5 text-purple-500" />
                        <h3 className="font-semibold text-gray-900">Color Palette</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: "Primary", color: system.colors.primary },
                          { label: "Secondary", color: system.colors.secondary },
                          { label: "Accent", color: system.colors.accent },
                          { label: "Background", color: system.colors.background },
                          { label: "Foreground", color: system.colors.foreground },
                        ].map(({ label, color }) => (
                          <div
                            key={label}
                            className="flex items-center gap-3 p-2 rounded-lg bg-white border border-gray-100"
                          >
                            <div
                              className="w-10 h-10 rounded-lg ring-1 ring-gray-200"
                              style={{ backgroundColor: color }}
                            />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{label}</p>
                              <p className="text-xs text-gray-400 font-mono">{color}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Layout */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-2 mb-4">
                        <Layout className="w-5 h-5 text-green-500" />
                        <h3 className="font-semibold text-gray-900">Layout & Style</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {system.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Use Cases */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                      <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-5 h-5 text-orange-500" />
                        <h3 className="font-semibold text-gray-900">Best For</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {system.useCase.map((use) => (
                          <span
                            key={use}
                            className="px-3 py-1.5 text-sm bg-white border border-gray-200 text-gray-600 rounded-full"
                          >
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "cursor" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col"
            >
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
                      <span className="text-sm font-medium text-gray-700">Cursor AI Prompt</span>
                      <button
                        onClick={copyCursorPrompt}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                      >
                        {copiedCursor ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy for Cursor
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-6 text-sm text-gray-800 whitespace-pre-wrap overflow-x-auto font-mono leading-relaxed">
                      {system.prompt.cursor}
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "figma" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex flex-col"
            >
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
                      <span className="text-sm font-medium text-gray-700">Figma AI Prompt</span>
                      <button
                        onClick={copyFigmaPrompt}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                      >
                        {copiedFigma ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy for Figma
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-6 text-sm text-gray-800 whitespace-pre-wrap overflow-x-auto font-mono leading-relaxed">
                      {system.prompt.figma}
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
