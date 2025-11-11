import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { FileText, Users, TrendingUp, ExternalLink } from "lucide-react";

export function CurrentWork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const responsibilities = [
    {
      icon: FileText,
      title: "Documentation Architecture",
      description: "Designing comprehensive documentation systems for cloud infrastructure that scale globally.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Users,
      title: "Developer Onboarding",
      description: "Creating seamless onboarding flows that help thousands of developers get started quickly.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      title: "Content Strategy",
      description: "Leading content initiatives that drive adoption and make complex cloud concepts accessible.",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Current Work
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
            Building at{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Northflank
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            As Content & Engineering Lead at a $24M VC-backed UK SaaS, I'm on a mission to make cloud infrastructure understandable and accessible for developers worldwide.
          </p>
          <a
            href="https://northflank.com/author/daniel-adeboye"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
          >
            View my author page
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {responsibilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Impact showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="p-12 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h3 className="text-3xl mb-4">Published Technical Excellence</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                From AI/ML deployment guides to Kubernetes deep-dives, creating content that bridges the gap between complex cloud infrastructure and practical implementation.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-sm text-emerald-300">
                  AI/ML Platforms
                </span>
                <span className="px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-sm text-teal-300">
                  Kubernetes
                </span>
                <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-sm text-cyan-300">
                  CI/CD
                </span>
                <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm text-blue-300">
                  DevOps
                </span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-6xl md:text-7xl bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-gray-400 text-lg">Comprehensive Articles</div>
              <div className="text-sm text-gray-500 mt-2">Published at Northflank</div>
            </div>
          </div>
        </motion.div>

        {/* Company context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <div className="text-sm text-gray-400 mb-1">Company</div>
            <div className="text-xl">Northflank - UK SaaS Platform</div>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <div className="text-sm text-gray-400 mb-1">Funding</div>
            <div className="text-xl">$24M VC-Backed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
