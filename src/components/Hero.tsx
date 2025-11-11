import { motion } from "motion/react";
import { ArrowRight, MapPin, Github, Linkedin } from "lucide-react";

function XLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 3h3l13 17h-3L4 3z" />
      <path d="M17 3h3L6 21H3l14-18z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Subtle grid overlay above the background for consistency */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left-aligned content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 md:space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-2 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-full"
            >
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-400 text-xs md:text-sm">Available for speaking & consulting</span>
            </motion.div>

            {/* Main headline */}
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter leading-tight">
                Making Technology{" "}
                <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent block sm:inline">
                  Understandable
                </span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-400 max-w-full md:max-w-3xl">
                From Code That Works to Code That Connects: A Developer Relations Engineer's Mission to Bridge the Gap Between Technology and Humanity.
              </p>
            </div>

            {/* Subtitle */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <span>Content & Engineering Lead at</span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded">
                  Northflank
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-400" role="region" aria-label="Location">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>

            {/* Key stats removed per request */}

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4" role="navigation" aria-label="Main actions">
              <motion.a
                href="#origin"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3 text-sm sm:text-base font-semibold bg-white text-black rounded-full hover:bg-gray-200 transition-all duration-300 transform shadow-lg hover:shadow-xl whitespace-nowrap min-h-[44px]"
                aria-label="Read my story"
              >
                Read My Story
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>
              <motion.a
                href="#articles"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3 text-sm sm:text-base font-semibold bg-white/5 border border-white/15 rounded-full hover:bg-white/10 transition-all duration-300 transform whitespace-nowrap min-h-[44px]"
                aria-label="View my work portfolio"
              >
                View My Work
              </motion.a>
            </div>

            {/* Social links */}
            <div className="flex gap-2 pt-6" role="navigation" aria-label="Social media links">
              <a
                href="https://github.com/AdeboyeDN"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-white/10 rounded-full transition-colors duration-300"
                aria-label="Visit my GitHub profile"
              >
                <Github className="w-5 h-5 text-gray-400" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/daniel-adeboye"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-white/10 rounded-full transition-colors duration-300"
                aria-label="Connect with me on LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-gray-400" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com/AdeboyeDN"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-white/10 rounded-full transition-colors duration-300"
                aria-label="Follow me on X"
              >
                <XLogo className="w-5 h-5 text-gray-400" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right side - Visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden lg:flex relative"
          >
            <div className="relative w-full aspect-square">
              {/* Desktop-only photo card behind the floating containers */}
              <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 w-[380px] h-[460px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 vignette-corners pointer-events-none z-0 shadow-[0_20px_80px_rgba(16,185,129,0.08)]">
                <img src="/images/Daniel.jpeg" alt="Daniel" className="w-full h-full object-cover opacity-30" />
              </div>
              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-64 p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-2xl backdrop-blur-sm z-10"
              >
                <div className="text-sm text-gray-400 mb-2">Self-taught developer</div>
                <div className="text-lg">Started coding at 17 in a Lagos cybercafé</div>
              </motion.div>

              {/* New floating image card with 3-sided vignette (top, left, right) */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="absolute top-8 left-8 w-56 h-72 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl overflow-hidden backdrop-blur-sm z-10 shadow-[0_12px_48px_rgba(16,185,129,0.15)] vignette-edges-3"
              >
                <img
                  src="/images/Daniel.jpeg"
                  alt="Daniel"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-12 left-0 w-64 p-6 bg-gradient-to-br from-sky-500/10 to-blue-500/10 border border-sky-500/20 rounded-2xl backdrop-blur-sm z-10"
              >
                <div className="text-sm text-gray-400 mb-2">Developer Experience</div>
                <div className="text-lg">Building bridges between tech and humans</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 right-12 w-56 p-6 bg-gradient-to-br from-indigo-500/10 to-sky-500/10 border border-indigo-500/20 rounded-2xl backdrop-blur-sm z-10"
              >
                <div className="text-sm text-gray-400 mb-2">Mission</div>
                <div className="text-lg">Making complex tech understandable</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
