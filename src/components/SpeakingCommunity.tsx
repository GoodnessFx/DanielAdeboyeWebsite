import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Mic, Youtube, Users, ExternalLink, MessageSquare } from "lucide-react";

export function SpeakingCommunity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const topics = [
    "Developer Experience & Advocacy",
    "Technical Documentation Strategy",
    "DevOps & Cloud Infrastructure",
    "Security-First Development",
    "Building Developer Communities",
    "AI-Powered Developer Tools",
  ];

  const platforms = [
    { name: "YouTube", icon: Youtube, description: "Video content & tutorials" },
    { name: "Conferences", icon: Mic, description: "Speaking engagements" },
    { name: "Community", icon: Users, description: "Developer advocacy" },
    { name: "Social Media", icon: MessageSquare, description: "@AdeboyeDN" },
  ];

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
            Speaking & Community
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Sharing Knowledge{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Beyond Code
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            "Developer Advocate and Software Engineer based in Lagos Nigeria, lover of CLI tools" — actively speaking, creating content, and building community.
          </p>
        </motion.div>

        {/* Speaking topics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 p-8 md:p-12 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <Mic className="w-8 h-8 text-emerald-400 flex-shrink-0" />
            <h3 className="text-2xl md:text-3xl font-bold">Speaking Topics</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((topic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm md:text-base">{topic}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-white/10">
            <a
              href="https://sessionize.com/daniel-adeboye"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
            >
              View full speaker profile on Sessionize
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Platforms */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 text-center group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 md:w-8 md:h-8 text-emerald-400" />
                </div>
                <h4 className="text-lg md:text-xl mb-2">{platform.name}</h4>
                <p className="text-xs md:text-sm text-gray-400">{platform.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Community impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="p-8 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 rounded-2xl">
            <h3 className="text-2xl mb-4">Recognition</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Featured in <span className="text-teal-400">Technext24</span>: "How Daniel Adeboye is Redefining Developer Experience for Global Startups"
            </p>
            <p className="text-gray-400 text-sm">
              Recognized as one of Africa's leading DX advocates with a "rare blend of engineer, educator, and communicator"
            </p>
          </div>

          <div className="p-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl">
            <h3 className="text-2xl mb-4">Community Reach</h3>
            <div className="space-y-4">
              <div>
                <div className="text-4xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  10,000+
                </div>
                <p className="text-gray-400 text-sm">Developers reached across Africa</p>
              </div>
              <div>
                <div className="text-4xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  7+
                </div>
                <p className="text-gray-400 text-sm">Publishing platforms</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center p-12 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-3xl"
        >
          <h3 className="text-3xl mb-4">Interested in speaking opportunities?</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Available for conferences, workshops, podcasts, and community events. Let's make developer experience better together.
          </p>
          <a
            href="#contact"
            className="btn btn-pill bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg shadow-emerald-500/25 ring-1 ring-emerald-300/30"
          >
            Get in Touch
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
