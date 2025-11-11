import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerConfetti } from "../utils/confetti";
import { PartyPopper, Gamepad2, Rocket } from "lucide-react";

export function EasterEggs() {
  const [showKonamiMessage, setShowKonamiMessage] = useState(false);
  const [konamiCode, setKonamiCode] = useState<string[]>([]);
  const [shakeCount, setShakeCount] = useState(0);

  const konamiSequence = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "KeyB",
    "KeyA",
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newCode = [...konamiCode, e.code].slice(-10);
      setKonamiCode(newCode);

      // Check if Konami code matches
      if (JSON.stringify(newCode) === JSON.stringify(konamiSequence)) {
        triggerKonamiSuccess();
        setKonamiCode([]);
      }

      // Easter egg: Type "cybercafe"
      const typed = newCode.map(code => code.replace('Key', '')).join('').toLowerCase();
      if (typed.includes('cybercafe')) {
        showCybercafeStory();
        setKonamiCode([]);
      }
    };

    // Shake detection for mobile
    let lastShake = 0;
    const handleDeviceMotion = (e: DeviceMotionEvent) => {
      const acceleration = e.accelerationIncludingGravity;
      if (!acceleration) return;

      const { x = 0, y = 0, z = 0 } = acceleration;
      const movement = Math.abs(x) + Math.abs(y) + Math.abs(z);

      if (movement > 30 && Date.now() - lastShake > 1000) {
        lastShake = Date.now();
        handleShake();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("devicemotion", handleDeviceMotion);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("devicemotion", handleDeviceMotion);
    };
  }, [konamiCode]);

  const triggerKonamiSuccess = () => {
    // Trigger confetti bursts
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = Math.floor(50 * (timeLeft / duration));
      
      triggerConfetti({
        particleCount,
        spread: 360,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() * 0.3 }
      });
      triggerConfetti({
        particleCount,
        spread: 360,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() * 0.3 }
      });
    }, 250);

    // Show message
    setShowKonamiMessage(true);
    setTimeout(() => setShowKonamiMessage(false), 5000);
  };

  const showCybercafeStory = () => {
    alert("You found the secret! This is where it all started - a 17-year-old in a Lagos cybercafé, teaching himself to code. From that humble beginning to reaching 10,000+ developers across Africa. The journey continues...");
  };

  const handleShake = () => {
    setShakeCount(prev => prev + 1);
    
    // Visual feedback
    document.body.style.transform = `rotate(${Math.random() * 4 - 2}deg)`;
    setTimeout(() => {
      document.body.style.transform = '';
    }, 200);

    if (shakeCount > 0 && shakeCount % 3 === 0) {
      triggerConfetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.5, y: 0.6 }
      });
    }
  };

  return (
    <AnimatePresence>
      {showKonamiMessage && (
        <motion.div
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] p-12 bg-black/90 backdrop-blur-md border-4 border-emerald-500 rounded-3xl shadow-2xl text-center max-w-lg"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <PartyPopper className="w-24 h-24 text-yellow-400" />
          </motion.div>
          <h2 className="text-4xl mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            You Found It!
          </h2>
          <p className="text-xl text-gray-300 mb-4 flex items-center justify-center gap-2">
            The legendary Konami code still works! <Gamepad2 className="w-6 h-6 inline-block" />
          </p>
          <p className="text-gray-400 flex items-center justify-center gap-2">
            You're a true explorer. Daniel would be proud! <Rocket className="w-5 h-5 inline-block" />
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
