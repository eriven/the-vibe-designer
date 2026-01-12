"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Sparkles, Type, Palette, Layout, ChevronDown } from "lucide-react";
import { DesignSystem } from "@/types/design-system";
import { cn } from "@/lib/utils";

interface StyleRemixerProps {
  isOpen: boolean;
  onClose: () => void;
  designSystems: DesignSystem[];
}

export function StyleRemixer({ isOpen, onClose, designSystems }: StyleRemixerProps) {
  const [typographySource, setTypographySource] = useState<string>("");
  const [colorsSource, setColorsSource] = useState<string>("");
  const [layoutSource, setLayoutSource] = useState<string>("");
  
  // Initialize sources when designSystems loads
  useEffect(() => {
    if (designSystems.length >= 3) {
      setTypographySource(designSystems[0].id);
      setColorsSource(designSystems[1].id);
      setLayoutSource(designSystems[2].id);
    }
  }, [designSystems]);
  
  const [copied, setCopied] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const getSystem = (id: string): DesignSystem | null => {
    if (designSystems.length === 0) return null;
    return designSystems.find((s) => s.id === id) || designSystems[0];
  };

  const typographySystem = getSystem(typographySource);
  const colorsSystem = getSystem(colorsSource);
  const layoutSystem = getSystem(layoutSource);

  // Don't render if data not loaded
  if (!typographySystem || !colorsSystem || !layoutSystem) {
    return null;
  }

  const generateRemixedPrompt = () => {
    return `REMIXED DESIGN SYSTEM
=====================

This is a custom design system combining elements from multiple styles:
- Typography from: ${typographySystem.name}
- Colors from: ${colorsSystem.name}
- Layout from: ${layoutSystem.name}

---

${typographySystem.remixParts.typography}

---

${colorsSystem.remixParts.colors}

---

${layoutSystem.remixParts.layout}

---

IMPLEMENTATION NOTES:
- Maintain visual consistency by using the typography scale consistently
- Apply color palette across all UI elements as specified
- Follow the layout principles for spacing and component structure
- This remix combines complementary styles for a unique aesthetic`;
  };

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(generateRemixedPrompt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const DropdownSelect = ({
    value,
    onChange,
    label,
    icon: Icon,
    color,
    dropdownId,
  }: {
    value: string;
    onChange: (id: string) => void;
    label: string;
    icon: typeof Type;
    color: string;
    dropdownId: string;
  }) => {
    const selectedSystem = getSystem(value)!; // Already guarded at component level
    const isOpen = activeDropdown === dropdownId;

    return (
      <div className="relative">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
          <Icon className={cn("w-4 h-4", color)} />
          {label}
        </label>
        <button
          onClick={() => setActiveDropdown(isOpen ? null : dropdownId)}
          className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors text-left"
        >
          <div
            className="w-10 h-10 rounded-lg ring-1 ring-gray-200"
            style={{ background: selectedSystem.preview.gradient }}
          />
          <div>
            <p className="font-medium text-gray-900">{selectedSystem.name}</p>
            <p className="text-sm text-gray-500 truncate">{selectedSystem.description}</p>
          </div>
          <ChevronDown
            className={cn(
              "w-5 h-5 text-gray-400 ml-auto transition-transform",
              isOpen && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-10 max-h-64 overflow-y-auto"
            >
              {designSystems.map((system) => (
                <button
                  key={system.id}
                  onClick={() => {
                    onChange(system.id);
                    setActiveDropdown(null);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left",
                    system.id === value && "bg-orange-50"
                  )}
                >
                  <div
                    className="w-8 h-8 rounded-lg ring-1 ring-gray-200"
                    style={{ background: system.preview.gradient }}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "font-medium truncate",
                        system.id === value ? "text-orange-700" : "text-gray-900"
                      )}
                    >
                      {system.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{system.description}</p>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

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
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-[10%] md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl md:max-h-[80vh] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Style Remixer</h2>
                  <p className="text-sm text-gray-500">Mix typography, colors & layout from different systems</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <DropdownSelect
                  value={typographySource}
                  onChange={setTypographySource}
                  label="Typography"
                  icon={Type}
                  color="text-blue-500"
                  dropdownId="typography"
                />
                <DropdownSelect
                  value={colorsSource}
                  onChange={setColorsSource}
                  label="Colors"
                  icon={Palette}
                  color="text-purple-500"
                  dropdownId="colors"
                />
                <DropdownSelect
                  value={layoutSource}
                  onChange={setLayoutSource}
                  label="Layout"
                  icon={Layout}
                  color="text-green-500"
                  dropdownId="layout"
                />
              </div>

              {/* Preview */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">Remixed Prompt Preview</span>
                  <button
                    onClick={copyPrompt}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Prompt
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-xs text-gray-600 whitespace-pre-wrap font-mono bg-white p-4 rounded-lg border border-gray-200 max-h-64 overflow-y-auto">
                  {generateRemixedPrompt()}
                </pre>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
