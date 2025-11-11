import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Github, Linkedin, Globe, Newspaper, FileText, Mail } from "lucide-react";

// Stylized X logo (filled diagonals) approximating the modern X brand
function XLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 3h3l13 17h-3L4 3z" />
      <path d="M17 3h3L6 21H3l14-18z" />
    </svg>
  );
}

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
      icon: XLogo, 
      name: "X", 
      handle: "@AdeboyeDN",
      url: "https://twitter.com/AdeboyeDN",
      color: "from-sky-500 to-blue-500"
    },
    { 
      icon: Newspaper, 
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
                  <Icon className={`w-6 h-6 ${link.name === 'X' ? 'text-white' : ''}`} />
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

        {/* Single sentence above footer per request */}
        <div className="mt-12 text-center">
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Whether you need help with developer experience, technical content strategy, or want to discuss speaking opportunities - let's connect.
          </p>
        </div>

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
