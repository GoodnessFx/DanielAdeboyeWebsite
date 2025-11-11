import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Keyboard, X, PartyPopper, Lightbulb } from "lucide-react";

export function KeyboardShortcuts() {
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show help with '?' key
      if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowHelp(true);
      }

      // Close with Escape
      if (e.key === "Escape") {
        setShowHelp(false);
      }

      // Navigation shortcuts
      if (e.key === "h" && !e.ctrlKey && !e.metaKey && !showHelp) {
        navigateTo("#hero");
      }
      if (e.key === "a" && !e.ctrlKey && !e.metaKey && !showHelp) {
        navigateTo("#articles");
      }
      if (e.key === "c" && !e.ctrlKey && !e.metaKey && !showHelp) {
        navigateTo("#contact");
      }

      // Scroll shortcuts
      if (e.key === "ArrowUp" && e.shiftKey) {
        e.preventDefault();
        window.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
      }
      if (e.key === "ArrowDown" && e.shiftKey) {
        e.preventDefault();
        window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      }

      // Top/Bottom
      if (e.key === "Home") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (e.key === "End") {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
    };

    const navigateTo = (id: string) => {
      const element = document.querySelector(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showHelp]);

  const shortcuts = [
    { key: "?", description: "Show this help menu" },
    { key: "Esc", description: "Close menus/modals" },
    { key: "h", description: "Go to Home" },
    { key: "a", description: "Go to Articles" },
    { key: "c", description: "Go to Contact" },
    { key: "Home", description: "Scroll to top" },
    { key: "End", description: "Scroll to bottom" },
    { key: "Shift + ↑", description: "Page up" },
    { key: "Shift + ↓", description: "Page down" },
    { key: "Konami Code", description: "Secret surprise!" },
  ];

  return (
    <>
      {/* Help button */}
      <motion.button
        onClick={() => setShowHelp(true)}
        className="hidden lg:flex fixed bottom-8 left-8 z-40 items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-colors text-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Keyboard shortcuts"
      >
        <Keyboard className="w-4 h-4" />
        <span className="text-xs">Press ? for shortcuts</span>
      </motion.button>

      {/* Help modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              className="relative w-full max-w-2xl p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowHelp(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <Keyboard className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-3xl">Keyboard Shortcuts</h2>
                  <p className="text-gray-400 text-sm">Navigate faster with your keyboard</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl"
                  >
                    <span className="text-gray-300">{shortcut.description}</span>
                    <kbd className="px-3 py-1 bg-black/50 border border-white/20 rounded-lg text-sm font-mono text-emerald-400">
                      {shortcut.key}
                    </kbd>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-gray-400">
                <p className="flex items-center justify-center gap-2"><Lightbulb className="w-4 h-4 inline-block" /> Tip: Try the Konami code for a surprise!</p>
                <p className="mt-2 text-xs font-mono">↑ ↑ ↓ ↓ ← → ← → B A</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
