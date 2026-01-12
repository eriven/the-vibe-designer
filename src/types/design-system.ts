// Types only - no data
export interface DesignSystem {
  id: string;
  name: string;
  description: string;
  useCase: string[];
  mood: string[];
  mode: "light" | "dark";
  typography: "sans" | "serif" | "mono" | "display";
  font: {
    heading: string;
    body: string;
    google: string;
  };
  prompt: {
    cursor: string;
    figma: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
  preview: {
    gradient: string;
    pattern?: string;
  };
  tags: string[];
  remixParts: {
    typography: string;
    colors: string;
    layout: string;
  };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "all", name: "All Styles", icon: "Layers" },
  { id: "saas", name: "SaaS & Dashboards", icon: "LayoutDashboard" },
  { id: "creative", name: "Creative & Portfolio", icon: "Palette" },
  { id: "editorial", name: "Editorial & Blog", icon: "BookOpen" },
  { id: "ecommerce", name: "E-commerce", icon: "ShoppingBag" },
  { id: "developer", name: "Developer Tools", icon: "Terminal" },
];

export const moods = [
  "Professional",
  "Playful",
  "Minimal",
  "Bold",
  "Elegant",
  "Technical",
  "Warm",
  "Modern",
];
