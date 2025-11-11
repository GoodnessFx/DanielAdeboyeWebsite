import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Building2, Shield, Cloud, Globe } from "lucide-react";

export function CareerTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(3);

  const companies = [
    {
      icon: Building2,
      name: "Eccles IT",
      role: "Software Engineer Intern",
      period: "2020-2021",
      description: "First professional role where I built features that worked perfectly but users couldn't understand.",
      achievements: ["Built production features", "Learned the hard way about user experience"],
      color: "from-gray-500 to-slate-500",
    },
    {
      icon: Shield,
      name: "Onboardbase",
      role: "Developer Advocate",
      period: "2022-2023",
      description: "Built structured documentation from scratch and pioneered security-first education.",
      achievements: [
        "Reached 10,000+ developers across Africa",
        "Created starter kits, blog posts, video content",
        "Focused on secrets management and API security",
      ],
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Cloud,
      name: "PipeOps",
      role: "Developer Experience Lead",
      period: "2023-2024",
      description: "Built entire developer education ecosystem, making DevOps accessible to startups.",
      achievements: [
        "Combined engineering with strategic storytelling",
        "Became recognized voice in Africa's SaaS ecosystem",
        "Made DevOps accessible to startups",
      ],
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Globe,
      name: "Northflank",
      role: "Content & Engineering Lead",
      period: "2024-Present",
      description: "Designing documentation architecture for cloud infrastructure at a $24M VC-backed UK SaaS.",
      achievements: [
        "Published 50+ comprehensive technical articles",
        "Created onboarding flows for thousands of developers worldwide",
        "Leading content strategy for global platform",
      ],
      color: "from-cyan-500 to-blue-500",
      current: true,
    },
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
            Career Journey
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Four Companies.{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              One Mission.
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            A journey from intern to leader, transforming how developers experience technology at every step.
          </p>
        </motion.div>

        {/* Timeline navigation */}
        <div className="mb-12 flex flex-wrap gap-3">
          {companies.map((company, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                activeIndex === index
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                  : "bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400"
              }`}
            >
              {company.name}
              {company.current && activeIndex !== index && (
                <span className="ml-2 inline-block w-2 h-2 bg-emerald-400 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Timeline cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {companies.map((company, index) => {
            const Icon = company.icon;
            const isActive = activeIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setActiveIndex(index)}
                className={`relative p-8 rounded-2xl border cursor-pointer transition-all duration-500 ${
                  isActive
                    ? "bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/30 scale-[1.02]"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:scale-[1.01]"
                }`}
              >
                {company.current && (
                  <div className="absolute -top-3 -right-3 px-3 py-1 bg-emerald-500 text-white text-xs rounded-full">
                    Current
                  </div>
                )}

                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${company.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl mb-1">{company.name}</h3>
                    <p className="text-gray-400">{company.role}</p>
                    <p className="text-sm text-gray-500 mt-1">{company.period}</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">{company.description}</p>

                <div className="space-y-2">
                  {company.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${company.color}`} />
                      <p className="text-sm text-gray-400 flex-1">{achievement}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Impact metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid md:grid-cols-2 gap-6"
        >
          <div className="p-8 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 rounded-2xl">
            <div className="text-sm text-gray-400 mb-2">Total Impact</div>
            <div className="text-4xl mb-2 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              10,000+ Developers
            </div>
            <p className="text-gray-400">Reached across Africa through documentation, content, and advocacy</p>
          </div>
          <div className="p-8 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border border-cyan-500/20 rounded-2xl">
            <div className="text-sm text-gray-400 mb-2">Progression</div>
            <div className="text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Intern → Lead
            </div>
            <p className="text-gray-400">From learning the craft to shaping the industry in just 4 years</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
