import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Moon, Sun, Zap } from "lucide-react";

type Theme = "dark" | "retro";

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const allowed: Theme[] = ["dark", "retro"];
    const initial: Theme = allowed.includes(saved as Theme) ? (saved as Theme) : "retro";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    
    root.classList.remove("theme-dark", "theme-light", "theme-retro");
    root.classList.add(`theme-${newTheme}`);
    
    const themes = {
      dark: {
        bg: "#0A0A0A",
        text: "#FFFFFF",
        accent: "#3B82F6", // blue accent
      },
      // Repurpose retro as a clean white theme per request
      retro: {
        bg: "#FFFFFF",
        text: "#0A0A0A",
        accent: "#2563EB", // balanced blue
      },
    };

    const colors = themes[newTheme];
    root.style.setProperty("--bg-color", colors.bg);
    root.style.setProperty("--text-color", colors.text);
    root.style.setProperty("--accent-color", colors.accent);
  };

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    setIsOpen(false);
  };

  // Only expose the Lagos Nights theme in the UI
  const themes = [
    { id: "dark" as Theme, name: "Lagos Nights", icon: Moon, color: "from-blue-500 to-purple-500" },
  ];

  const currentTheme = themes.find(t => t.id === theme);
  const CurrentIcon = currentTheme?.icon || Moon;

  return (
    <div className="fixed top-6 right-6 z-50">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <CurrentIcon className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 p-2 bg-black/90 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl min-w-[200px]"
          >
            <div className="text-xs text-gray-400 px-3 py-2 uppercase tracking-wider">
              Choose Theme
            </div>
            {themes.map((t) => {
              const Icon = t.icon;
              return (
                <motion.button
                  key={t.id}
                  onClick={() => changeTheme(t.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[40px] whitespace-nowrap rounded-lg transition-all ${
                    theme === t.id
                      ? "bg-white/20 text-white"
                      : "hover:bg-white/10 text-gray-300"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{t.name}</span>
                  {theme === t.id && (
                    <motion.div
                      layoutId="active-theme"
                      className="ml-auto w-2 h-2 bg-blue-400 rounded-full"
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
