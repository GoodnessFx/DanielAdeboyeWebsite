import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Github, Heart, Globe2, ExternalLink } from "lucide-react";

export function OpenSource() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredTools = [
    "Gitsecure", "Convoy", "PipeOps", "Clouddley", 
    "APIToolkit", "Brimble", "IdentityPass", "and more..."
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-transparent to-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Open Source
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Celebrating{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              African Innovation
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            Curating and showcasing developer tools built by Africans for the world.
          </p>
        </motion.div>

        {/* Main project card */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Project info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="p-8 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl">DevTools in Africa</h3>
                  <p className="text-gray-400 text-sm">Open Source Collection</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                A curated collection of developer tools built by Africans, showcasing the incredible innovation happening across the continent.
              </p>
              <a
                href="https://github.com/AdeboyeDN/DevTools-in-Africa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Github className="w-5 h-5" />
                View on GitHub
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl mb-3">The Mission</h4>
                <p className="text-gray-400 leading-relaxed">
                  To celebrate and amplify African tech innovation, proving that world-class developer tools are being built right here on the continent.
                </p>
              </div>

              <div>
                <h4 className="text-xl mb-3">The Impact</h4>
                <p className="text-gray-400 leading-relaxed">
                  Helping developers discover quality tools from Africa while giving African founders the visibility they deserve in the global tech ecosystem.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Featured tools */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-2 mb-6">
                <Heart className="w-5 h-5 text-red-400" />
                <h4 className="text-xl">Featured Tools</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {featuredTools.map((tool, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="text-sm text-gray-300">{tool}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 rounded-2xl">
              <h4 className="text-xl mb-4">Categories Covered</h4>
              <div className="space-y-3">
                {[
                  "Security & Authentication",
                  "DevOps & Deployment",
                  "API Management",
                  "Cloud Infrastructure",
                  "Developer Tools",
                ].map((category, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400" />
                    <span className="text-gray-300">{category}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-sm text-gray-400 mb-2">Contribution Model</div>
              <p className="text-gray-300 leading-relaxed">
                Open to contributions from the community. Helping build a comprehensive directory of African developer tools.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quote card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 p-12 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-3xl"
        >
          <div className="text-4xl text-emerald-400 mb-6">"</div>
          <p className="text-2xl md:text-3xl mb-6 leading-relaxed">
            Africa isn't just consuming technology — we're <span className="text-emerald-400">building it</span>. These tools prove it.
          </p>
          <div className="text-gray-400">— On celebrating African innovation</div>
        </motion.div>
      </div>
    </section>
  );
}
