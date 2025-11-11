import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Github, Linkedin, Globe, BookOpen, FileText, Mail } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const socialLinks = [
    { 
      icon: Github, 
      name: "GitHub", 
      handle: "@AdeboyeDN",
      url: "https://github.com/AdeboyeDN",
      color: "from-gray-500 to-slate-500"
    },
    { 
      icon: Linkedin, 
      name: "LinkedIn", 
      handle: "daniel-adeboye",
      url: "https://linkedin.com/in/daniel-adeboye",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: FaXTwitter, 
      name: "X (Twitter)", 
      handle: "@AdeboyeDN",
      url: "https://twitter.com/AdeboyeDN",
      color: "from-sky-500 to-blue-500"
    },
    { 
      icon: BookOpen, 
      name: "Hashnode", 
      handle: "adeboyedn.hashnode.dev",
      url: "https://adeboyedn.hashnode.dev",
      color: "from-emerald-500 to-teal-500"
    },
    { 
      icon: FileText, 
      name: "Northflank", 
      handle: "Author Profile",
      url: "https://northflank.com/author/daniel-adeboye",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: Globe, 
      name: "Sessionize", 
      handle: "Speaker Profile",
      url: "https://sessionize.com/daniel-adeboye",
      color: "from-orange-500 to-red-500"
    },
  ];

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Let's Connect
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            Build Better{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Developer Experiences
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Available for speaking engagements, consulting, and collaborations. Let's make technology more understandable together.
          </p>
        </motion.div>

        {/* Social links grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl mb-2 group-hover:text-emerald-400 transition-colors">{link.name}</h3>
                <p className="text-gray-400 text-sm">{link.handle}</p>
              </motion.a>
            );
          })}
        </div>

        {/* Additional platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16 p-12 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl"
        >
          <h3 className="text-2xl mb-6 text-center">Also Find Me On</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "Medium", url: "https://medium.com/@adeboyedn" },
              { name: "DEV.to", url: "https://dev.to/adeboyedn" },
              { name: "Product Hunt", url: "#" },
              { name: "YouTube", url: "#" },
            ].map((platform, index) => (
              <a
                key={index}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 text-gray-300 hover:text-emerald-400"
              >
                {platform.name}
              </a>
            ))}
          </div>
        </motion.div>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="p-16 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl text-center"
        >
          <Mail className="w-16 h-16 mx-auto mb-6 text-emerald-400" />
          <h3 className="text-3xl md:text-4xl mb-6">
            Ready to collaborate?
          </h3>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Whether you need help with developer experience, technical content strategy, or want to discuss speaking opportunities — let's connect.
          </p>
          <div className="text-gray-400 mb-8">
            Reach out through any of the platforms above
          </div>
          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="https://linkedin.com/in/daniel-adeboye"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pill bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg shadow-emerald-500/25 ring-1 ring-emerald-300/30"
            >
              <Linkedin className="w-5 h-5" />
              Connect on LinkedIn
            </a>
            <a
              href="https://twitter.com/AdeboyeDN"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-pill bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <FaXTwitter className="w-5 h-5" />
              Follow on X
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-20 pt-12 border-t border-white/10 text-center"
        >
          <p className="text-gray-500 mb-4">
            © 2025 Daniel Adeboye. Making technology understandable, one developer at a time.
          </p>
          <p className="text-sm text-gray-600">
            Based in Lagos, Nigeria • Impacting developers worldwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
