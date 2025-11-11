import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { BookOpen, Target, Heart } from "lucide-react";

export function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Philosophy & Vision
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Building{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Trust Through Words
            </span>
          </h2>
        </motion.div>

        {/* Famous quote - large and centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20 p-8 md:p-16 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl text-center relative overflow-hidden"
        >
          {/* Decorative elements: visible on all breakpoints with responsive sizing */}
          <div className="absolute -top-2 -left-2 text-6xl md:text-9xl text-emerald-500/10 font-serif select-none">"</div>
          <div className="absolute -bottom-2 -right-2 text-6xl md:text-9xl text-cyan-500/10 font-serif select-none">"</div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <p className="text-lg sm:text-xl md:text-4xl leading-relaxed md:leading-snug mb-8 px-1">
              Documentation is not just writing. It's <span className="text-emerald-400 font-semibold">design</span>, <span className="text-teal-400 font-semibold">empathy</span>, and <span className="text-cyan-400 font-semibold">storytelling</span>. You're building trust through words.
            </p>
            <div className="text-lg md:text-xl text-gray-400">— Daniel Adeboye</div>
          </div>
        </motion.div>

        {/* Core beliefs */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl mb-4 font-bold">Mission</h3>
            <p className="text-gray-400 leading-relaxed">
              Closing the gap between complex technology and the developers who need to use it. Making the impossible feel accessible.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl mb-4 font-bold">Vision</h3>
            <p className="text-gray-400 leading-relaxed">
              Shaping how Africa experiences technology. Building a generation of developers who understand that great code connects with people.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl mb-4 font-bold">Approach</h3>
            <p className="text-gray-400 leading-relaxed">
              Engineering meets empathy. Every piece of documentation, every tutorial, every guide is built with the developer's journey in mind.
            </p>
          </motion.div>
        </div>

        {/* Key principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl"
        >
          <h3 className="text-3xl mb-8 text-center font-bold">Core Principles</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Code That Connects",
                description: "Technology is only valuable when people can use it. Great code means nothing if users don't understand it.",
              },
              {
                title: "Documentation as Design",
                description: "Documentation isn't an afterthought—it's a core part of the product experience that deserves the same care as the code itself.",
              },
              {
                title: "Empathy-Driven Education",
                description: "Understanding the developer's journey, pain points, and goals to create content that truly helps.",
              },
              {
                title: "African Excellence",
                description: "Proving that world-class developer experience and technical education can come from Africa.",
              },
            ].map((principle, index) => (
              <div key={index} className="p-6 bg-white/5 border border-white/10 rounded-xl transform transition-transform hover:scale-105">
                <h4 className="text-lg mb-3 text-emerald-400 font-semibold">{principle.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Impact statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center max-w-3xl mx-auto"
        >
          <p className="text-xl md:text-3xl text-gray-300 leading-relaxed">
            This person doesn't just build software — they build{" "}
            <span className="text-emerald-400 font-semibold">bridges</span> between technology and the humans who use it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
