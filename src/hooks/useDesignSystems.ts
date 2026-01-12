"use client";

import { useState, useEffect } from "react";
import { DesignSystem } from "@/types/design-system";

interface UseDesignSystemsResult {
  systems: DesignSystem[];
  loading: boolean;
  error: string | null;
}

// Cache the data globally to avoid refetching
let cachedSystems: DesignSystem[] | null = null;

export function useDesignSystems(): UseDesignSystemsResult {
  const [systems, setSystems] = useState<DesignSystem[]>(cachedSystems || []);
  const [loading, setLoading] = useState(!cachedSystems);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cachedSystems) {
      setSystems(cachedSystems);
      setLoading(false);
      return;
    }

    fetch("/data/design-systems.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch design systems");
        return res.json();
      })
      .then((data: DesignSystem[]) => {
        cachedSystems = data;
        setSystems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { systems, loading, error };
}

// Font loading utility - loads font only when needed
const loadedFonts = new Set<string>();

export function loadFont(googleFontString: string): Promise<void> {
  if (loadedFonts.has(googleFontString)) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.href = `https://fonts.googleapis.com/css2?family=${googleFontString}&display=swap`;
    link.rel = "stylesheet";
    
    link.onload = () => {
      loadedFonts.add(googleFontString);
      resolve();
    };
    
    link.onerror = () => {
      // Still resolve, just without the font
      resolve();
    };
    
    document.head.appendChild(link);
  });
}

// Preload a font (doesn't block)
export function preloadFont(googleFontString: string): void {
  if (loadedFonts.has(googleFontString)) return;
  
  const link = document.createElement("link");
  link.href = `https://fonts.googleapis.com/css2?family=${googleFontString}&display=swap`;
  link.rel = "preload";
  link.as = "style";
  document.head.appendChild(link);
}
