import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Sparkles, Rocket, MessageSquare, X, Briefcase, Code, BookOpen, Handshake } from "lucide-react";

export function FloatingCTA() {
  const [ctaText, setCtaText] = useState("Let's Work Together");
  const [ctaIcon, setCtaIcon] = useState(<Briefcase className="w-5 h-5" />);
  const [showContact, setShowContact] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollY < windowHeight * 0.5) {
        setCtaText("Let's Work Together");
        setCtaIcon(<Briefcase className="w-5 h-5" />);
      } else if (scrollY < windowHeight * 1.5) {
        setCtaText("Hire Daniel");
        setCtaIcon(<Rocket className="w-5 h-5" />);
      } else if (scrollY < windowHeight * 2.5) {
        setCtaText("Start a Project");
        setCtaIcon(<Code className="w-5 h-5" />);
      } else if (scrollY > documentHeight - windowHeight * 1.5) {
        setCtaText("Get in Touch");
        setCtaIcon(<Mail className="w-5 h-5" />);
      } else {
        setCtaText("Let's Collaborate");
        setCtaIcon(<Handshake className="w-5 h-5" />);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Pulse animation every 10 seconds
    const pulseInterval = setInterval(() => {
      setShouldPulse(true);
      setTimeout(() => setShouldPulse(false), 1000);
    }, 10000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(pulseInterval);
    };
  }, []);

  return (
    <>
      {/* Desktop: Bottom-right floating button */}
      <motion.div
        className="hidden lg:block fixed bottom-8 right-8 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={() => setShowContact(true)}
          className="group relative px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={shouldPulse ? { scale: [1, 1.1, 1] } : {}}
        >
          {ctaIcon}
          <span className="font-medium">{ctaText}</span>
          
          {/* Pulse ring */}
          {shouldPulse && (
            <motion.div
              className="absolute inset-0 rounded-full bg-emerald-500/30"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1 }}
            />
          )}
        </motion.button>
      </motion.div>

      {/* Mobile: Bottom sticky bar */}
      <motion.div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-black to-transparent"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.button
          onClick={() => setShowContact(true)}
          className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full shadow-lg shadow-emerald-500/25 font-medium flex items-center justify-center gap-2"
          whileTap={{ scale: 0.95 }}
        >
          <Rocket className="w-5 h-5" />
          {ctaText}
        </motion.button>
      </motion.div>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowContact(false)}
          >
            <motion.div
              className="relative w-full max-w-lg p-8 bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowContact(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl mb-2">Let's Build Something Amazing</h3>
                <p className="text-gray-400">
                  Available for speaking, consulting, and collaborations
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="https://linkedin.com/in/daniel-adeboye"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">LinkedIn</div>
                      <div className="text-sm text-gray-400">Connect professionally</div>
                    </div>
                  </div>
                </a>

                <a
                  href="https://twitter.com/AdeboyeDN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-5 h-5 text-sky-400" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">Twitter / X</div>
                      <div className="text-sm text-gray-400">Send a DM</div>
                    </div>
                  </div>
                </a>

                <a
                  href="#contact"
                  onClick={() => setShowContact(false)}
                  className="block w-full p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 text-center font-medium"
                >
                  View All Contact Options
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 text-center text-sm text-gray-400">
                Usually responds within 24 hours
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
