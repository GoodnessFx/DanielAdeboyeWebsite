import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Shield, Bug, Code2, ExternalLink, Users2 } from "lucide-react";

export function GitSecure() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-white/5 to-transparent" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Entrepreneurship
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Co-Founded{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              GitSecure
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            AI-powered security platform helping developers create secure code from day one.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Company info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl">GitSecure</h3>
                  <p className="text-gray-400 text-sm">Security-First Development</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Co-founded with Taiwo Kareem to solve a critical problem: making security accessible to developers before code reaches production.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Users2 className="w-4 h-4" />
                <span>Co-Founder with Taiwo Kareem</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl">Mission</h4>
              <p className="text-gray-400 leading-relaxed">
                Building an AI-powered security platform that helps developers write secure code from the start, rather than fixing vulnerabilities after deployment.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-sm text-gray-400 mb-1">Founded</div>
                <div className="text-lg">~2023-2024</div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-sm text-gray-400 mb-1">Focus</div>
                <div className="text-lg">AI Security</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Wasps product */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="p-8 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Bug className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl">Wasps</h3>
                    <p className="text-gray-400 text-sm">AI Code Review Tool</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-sm text-emerald-300">
                  Flagship Product
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg mb-3">The Concept</h4>
                  <p className="text-gray-400 leading-relaxed">
                    "Grammarly for code" - an AI-powered tool that reviews your code <span className="text-emerald-400">before</span> you push to GitHub.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg">Key Features</h4>
                  <div className="space-y-2">
                    {[
                      "VS Code integration for seamless workflow",
                      "Powered by GPT-4 for intelligent analysis",
                      "Reviews code before pushing to GitHub",
                      "Identifies security vulnerabilities early",
                    ].map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" />
                        <p className="text-sm text-gray-300">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Launch</div>
                      <div className="text-lg">Product Hunt - August 2025</div>
                    </div>
                    <Code2 className="w-8 h-8 text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Philosophy card */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-sm text-gray-400 mb-2">Founding Philosophy</div>
              <p className="text-gray-300 leading-relaxed">
                "Why should startups care about security from day zero? Because fixing security issues in production is 10x harder than building security in from the start."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
