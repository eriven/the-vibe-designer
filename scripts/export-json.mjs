// Run with: node scripts/export-json.mjs
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Since we can't directly import TS, we'll dynamically import from the compiled version
// For now, let's just create the structure

const data = {
  categories: [
    { id: "all", name: "All Styles", icon: "Layers" },
    { id: "saas", name: "SaaS & Dashboards", icon: "LayoutDashboard" },
    { id: "creative", name: "Creative & Portfolio", icon: "Palette" },
    { id: "editorial", name: "Editorial & Blog", icon: "BookOpen" },
    { id: "ecommerce", name: "E-commerce", icon: "ShoppingBag" },
    { id: "developer", name: "Developer Tools", icon: "Terminal" },
  ],
  moods: [
    "Professional",
    "Playful",
    "Minimal",
    "Bold",
    "Elegant",
    "Technical",
    "Warm",
    "Modern",
  ]
};

console.log("Export structure ready. Design systems need manual conversion.");
