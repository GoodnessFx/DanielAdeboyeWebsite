import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Quote, Star, Building2, User, Globe, Newspaper, Rocket } from "lucide-react";

export function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      quote: "Daniel has a rare blend of engineer, educator, and communicator. His work is transforming how developers experience technology.",
      author: "Industry Recognition",
      role: "Featured in Technext24",
      icon: User,
    },
    {
      quote: "The documentation Daniel creates isn't just technical—it's a masterclass in making complex concepts accessible.",
      author: "Development Community",
      role: "Developer Advocate",
      icon: Rocket,
    },
    {
      quote: "From Lagos to global impact—Daniel is proof that world-class developer experience can come from anywhere.",
      author: "Tech Community",
      role: "African Tech Ecosystem",
      icon: Globe,
    },
  ];

  const companies = [
    { name: "Northflank", logo: <Building2 className="w-8 h-8 text-blue-400" /> },
    { name: "PipeOps", logo: <Globe className="w-8 h-8 text-sky-400" /> },
    { name: "Onboardbase", logo: <Newspaper className="w-8 h-8 text-purple-400" /> },
    { name: "GitSecure", logo: <Star className="w-8 h-8 text-indigo-400" /> },
  ];

  const achievements = [
    { icon: Star, label: "Featured in Technext24", color: "from-yellow-500 to-orange-500" },
    { icon: Building2, label: "4 Companies Transformed", color: "from-blue-500 to-cyan-500" },
    { icon: Quote, label: "50+ Published Articles", color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Trusted & Recognized
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Proven{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
        </motion.div>

        {/* Companies worked with */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="text-center text-gray-400 mb-8">Companies & Projects</div>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                <span className="text-3xl">{company.logo}</span>
                <span className="text-lg">{company.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials - Scrolling marquee */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />
          
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[400px] p-8 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl"
              >
                <Quote className="w-8 h-8 text-blue-400 mb-4" />
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    {(() => {
                      const Icon = testimonial.icon;
                      return <Icon className="w-5 h-5 text-gray-300" />;
                    })()}
                  </div>
                  <div>
                    <div className="text-white">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Achievement badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center hover:bg-white/10 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-lg text-gray-300">{achievement.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 p-12 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 rounded-3xl text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
          </div>
          <h3 className="text-2xl md:text-3xl mb-4">
            "How Daniel Adeboye is Redefining Developer Experience for Global Startups"
          </h3>
          <p className="text-gray-400 mb-4">Featured in Technext24</p>
          <div className="inline-block px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-sm text-blue-300">
            Recognized as one of Africa's leading DX advocates
          </div>
        </motion.div>
      </div>
    </section>
  );
}
