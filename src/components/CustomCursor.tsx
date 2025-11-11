import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setIsVisible(true);
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target.tagName === "A" || target.tagName === "BUTTON") {
        setCursorVariant("link");
        setCursorText("VIEW");
      } else if (target.classList.contains("project-card")) {
        setCursorVariant("project");
      } else if (target.classList.contains("article-card")) {
        setCursorVariant("article");
      } else if (target.classList.contains("draggable")) {
        setCursorVariant("drag");
        setCursorText("DRAG");
      }
    };

    const handleMouseLeave = () => {
      setCursorVariant("default");
      setCursorText("");
    };

    window.addEventListener("mousemove", moveCursor);
    
    // Add listeners to all interactive elements
    document.querySelectorAll("a, button, .project-card, .article-card, .draggable").forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.querySelectorAll("a, button, .project-card, .article-card, .draggable").forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: "rgba(16, 185, 129, 0.4)",
      border: "2px solid rgba(16, 185, 129, 0.8)",
    },
    link: {
      width: 64,
      height: 64,
      backgroundColor: "rgba(16, 185, 129, 0.2)",
      border: "2px solid rgba(16, 185, 129, 1)",
    },
    project: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(20, 184, 166, 0.2)",
      border: "2px solid rgba(20, 184, 166, 1)",
    },
    article: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(6, 182, 212, 0.2)",
      border: "2px solid rgba(6, 182, 212, 1)",
    },
    drag: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(16, 185, 129, 0.2)",
      border: "2px solid rgba(16, 185, 129, 1)",
    },
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="rounded-full flex items-center justify-center"
          variants={variants}
          animate={cursorVariant}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
          {cursorText && (
            <span className="text-white text-xs uppercase tracking-wider">
              {cursorText}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Trail effect */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-emerald-400 rounded-full pointer-events-none z-[9998] hidden lg:block mix-blend-screen opacity-60"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />
    </>
  );
}
