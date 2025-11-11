import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function NavigationDots() {
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { id: "hero", label: "Home" },
    { id: "origin", label: "Origin" },
    { id: "career", label: "Career" },
    { id: "work", label: "Work" },
    { id: "articles", label: "Articles" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-4">
      {sections.map((section, index) => (
        <div key={section.id} className="relative group">
          <motion.button
            onClick={() => scrollToSection(section.id)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === index
                ? "bg-emerald-500 scale-125"
                : "bg-white/30 hover:bg-white/50"
            }`}
            whileHover={{ scale: 1.5 }}
            whileTap={{ scale: 0.9 }}
          />
          
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="px-3 py-1 bg-black/90 border border-white/20 rounded-lg text-sm whitespace-nowrap">
              {section.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
