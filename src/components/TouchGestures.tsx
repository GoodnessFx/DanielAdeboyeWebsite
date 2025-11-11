import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";

export function TouchGestures() {
  const [swipeDirection, setSwipeDirection] = useState<string | null>(null);
  const [showSwipeHint, setShowSwipeHint] = useState(false);

  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      touchEndX = e.touches[0].clientX;
      touchEndY = e.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      const diffX = touchEndX - touchStartX;
      const diffY = touchEndY - touchStartY;
      const threshold = 100;

      // Horizontal swipe
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
        if (diffX > 0) {
          handleSwipeRight();
        } else {
          handleSwipeLeft();
        }
      }

      // Vertical swipe (pull to refresh simulation)
      if (diffY > threshold * 2 && touchStartY < 100) {
        handlePullToRefresh();
      }
    };

    const handleSwipeLeft = () => {
      setSwipeDirection("left");
      setTimeout(() => setSwipeDirection(null), 500);
      // Navigate to next section
      scrollToNextSection();
    };

    const handleSwipeRight = () => {
      setSwipeDirection("right");
      setTimeout(() => setSwipeDirection(null), 500);
      // Navigate to previous section
      scrollToPrevSection();
    };

    const handlePullToRefresh = () => {
      setShowSwipeHint(true);
      setTimeout(() => setShowSwipeHint(false), 2000);
      // Simulate refresh - scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const scrollToNextSection = () => {
      const sections = document.querySelectorAll("[id]");
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement;
        if (section.offsetTop > scrollPosition) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          break;
        }
      }
    };

    const scrollToPrevSection = () => {
      const sections = Array.from(document.querySelectorAll("[id]"));
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i] as HTMLElement;
        if (section.offsetTop < scrollPosition) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          break;
        }
      }
    };

    // Long press detection
    let pressTimer: NodeJS.Timeout;
    const handleLongPress = (e: TouchEvent) => {
      pressTimer = setTimeout(() => {
        // Show quick preview or context menu
        const target = e.target as HTMLElement;
        if (target.classList.contains("project-card")) {
          target.classList.add("long-press-active");
        }
      }, 500);
    };

    const handleLongPressEnd = (e: TouchEvent) => {
      clearTimeout(pressTimer);
      const target = e.target as HTMLElement;
      target.classList.remove("long-press-active");
    };

    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("touchstart", handleLongPress);
    document.addEventListener("touchend", handleLongPressEnd);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchstart", handleLongPress);
      document.removeEventListener("touchend", handleLongPressEnd);
    };
  }, []);

  return (
    <>
      {/* Swipe feedback */}
      <AnimatePresence>
        {swipeDirection && (
          <motion.div
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <div className="p-6 bg-black/90 backdrop-blur-md border border-emerald-500/30 rounded-2xl">
              <div className="text-4xl">
                {swipeDirection === "left" ? <ArrowLeft /> : <ArrowRight />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pull to refresh hint */}
      <AnimatePresence>
        {showSwipeHint && (
          <motion.div
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex items-center gap-2 px-6 py-3 bg-emerald-500/90 backdrop-blur-md rounded-full text-white text-sm">
              <RefreshCw className="w-4 h-4" />
              <span>Refreshed!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
