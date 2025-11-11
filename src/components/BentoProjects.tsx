import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Shield, Globe2, Code, ExternalLink, Bug, Users } from "lucide-react";

export function BentoProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "GitSecure",
      subtitle: "AI-Powered Security Platform",
      description: "Co-founded startup helping developers write secure code with AI. Features Wasps - an AI code review tool powered by GPT-4.",
      icon: Shield,
      color: "from-purple-500 to-pink-500",
      size: "large", // 2x2
      metrics: ["Co-Founder", "Product Hunt Launch", "GPT-4 Powered"],
      link: "#",
    },
    {
      id: 2,
      title: "DevTools in Africa",
      subtitle: "Open Source Collection",
      description: "Curated collection celebrating developer tools built by Africans for the world.",
      icon: Globe2,
      color: "from-emerald-500 to-teal-500",
      size: "large", // 2x2
      metrics: ["Open Source", "GitHub", "Community"],
      link: "https://github.com/AdeboyeDN/DevTools-in-Africa",
    },
    {
      id: 3,
      title: "Northflank Content",
      subtitle: "50+ Technical Articles",
      description: "Comprehensive guides on AI/ML deployment, Kubernetes, CI/CD, and cloud infrastructure.",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      size: "medium", // 2x1
      metrics: ["50+ Articles", "Global Reach", "Technical Writing"],
      link: "https://northflank.com/author/daniel-adeboye",
    },
    
    {
      id: 5,
      title: "Wasps",
      subtitle: "AI Code Review Tool",
      description: "VS Code integration that reviews code before pushing to GitHub. Grammarly for code.",
      icon: Bug,
      color: "from-teal-500 to-cyan-500",
      size: "small", // 1x1
      metrics: ["VS Code", "AI-Powered"],
      link: "#",
    },
  ];

  const getGridClass = (size: string, index: number) => {
    if (size === "large") return "md:col-span-2 md:row-span-2";
    if (size === "medium") return "md:col-span-2";
    return "md:col-span-1";
  };

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Featured Projects
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Building{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            From startups to open source, creating tools and content that make technology accessible.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[280px] md:auto-rows-[240px]">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.a
                key={project.id}
                href={project.link}
                target={project.link.startsWith("http") ? "_blank" : undefined}
                rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`project-card group relative p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl hover:border-emerald-500/30 transition-all duration-500 overflow-hidden ${getGridClass(project.size, index)}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ scale: 1.02, zIndex: 10 }}
              >
                {/* Background gradient on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  initial={false}
                />

                {/* Content */}
                <div className="relative h-full flex flex-col">
                  {/* Icon */}
                  <div className={`w-12 h-12 mb-4 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mb-3">
                    <h3 className="text-xl lg:text-2xl mb-1 group-hover:text-emerald-400 transition-colors font-bold">
                      {project.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-gray-500">{project.subtitle}</p>
                  </div>

                  {/* Description - more visible on large cards */}
                  <p className={`text-gray-400 leading-relaxed mb-auto text-sm ${project.size === 'small' ? 'line-clamp-2' : 'line-clamp-3'}`}>
                    {project.description}
                  </p>

                  {/* Metrics stripped of pill/button styling; simple inline text with separators */}
                  <div className="mt-4 text-xs text-gray-500">
                    {project.metrics.join(" • ")}
                  </div>

                  {/* External link icon */}
                  <motion.div
                    className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={isHovered ? { rotate: -45 } : { rotate: 0 }}
                  >
                    <ExternalLink className="w-5 h-5 text-emerald-400" />
                  </motion.div>
                </div>

                {/* Hover glow effect */}
                <motion.div
                  className={`absolute -inset-[1px] bg-gradient-to-br ${project.color} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl -z-10 transition-opacity duration-500`}
                />
              </motion.a>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          {/* CTA sentence removed per request; keeping section spacing intact */}
        </motion.div>
      </div>
    </section>
  );
}
