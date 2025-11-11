import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code, Users, Lightbulb, Rocket } from "lucide-react";

export function OriginStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      icon: Code,
      year: "Age 17",
      title: "The Beginning",
      description: "Started coding in a Lagos cybercafé, teaching myself to build software that works.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Lightbulb,
      year: "2020",
      title: "The Turning Point",
      description: "Built a perfect feature at Eccles IT that clients couldn't use. That painful moment shaped everything.",
      color: "from-teal-500 to-cyan-500",
      highlight: true,
    },
    {
      icon: Users,
      year: "The Realization",
      title: "Code That Connects",
      description: "Realized great code means nothing if users don't understand it. Pivoted to Developer Experience.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Rocket,
      year: "Today",
      title: "Leading DX in Africa",
      description: "Reaching 10,000+ developers across Africa, shaping how the continent experiences technology.",
      color: "from-blue-500 to-purple-500",
    },
  ];

  return (
    <section id="origin" className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            The Origin Story
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            From Cybercafé to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Continental Impact
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            Every great journey starts with a painful lesson. Mine was realizing that perfect code is worthless if nobody can use it.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-12 md:space-y-16">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start group">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${milestone.color} p-[1px]`}>
                    <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                    milestone.highlight
                      ? "bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border-teal-500/30 shadow-lg shadow-teal-500/10"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`text-sm px-3 py-1 rounded-full bg-gradient-to-r ${milestone.color} text-white font-semibold`}>
                        {milestone.year}
                      </span>
                      {milestone.highlight && (
                        <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 font-medium">
                          Pivotal Moment
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl md:text-2xl mb-3 font-bold">{milestone.title}</h3>
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">{milestone.description}</p>
                  </div>
                </div>

                {/* Connecting line */}
                {index < milestones.length - 1 && (
                  <div className="ml-8 mt-4 md:mt-0 h-12 md:h-auto md:w-auto w-[2px] md:absolute md:left-8 md:top-20 md:bottom-0 bg-gradient-to-b from-white/20 to-white/5" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 md:mt-24 p-8 md:p-12 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-3xl"
        >
          <div className="text-4xl text-emerald-400 mb-4 md:mb-6">"</div>
          <p className="text-xl md:text-3xl mb-6 leading-relaxed">
            That moment taught me: <span className="text-emerald-400 font-semibold">Documentation is not just writing.</span> It's design, empathy, and storytelling. You're building trust through words.
          </p>
          <div className="text-gray-400 text-sm md:text-base">— The lesson that defined a career</div>
        </motion.div>
      </div>
    </section>
  );
}
