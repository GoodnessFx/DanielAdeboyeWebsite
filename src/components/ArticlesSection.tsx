import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ExternalLink, Filter } from "lucide-react";
import { Badge } from "./ui/badge";

export function ArticlesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "AI/ML", "Kubernetes", "CI/CD", "DevOps", "Security", "Databases"];

  const articles = [
    // AI/ML Articles
    { title: "Modal alternatives for AI/ML model deployment", category: "AI/ML", platform: "Northflank", url: "https://northflank.com" },
    { title: "RunPod GPU-backed API deployment", category: "AI/ML", platform: "Northflank", url: "https://northflank.com" },
    { title: "Together AI alternatives for LLM deployment", category: "AI/ML", platform: "Northflank", url: "https://northflank.com" },
    { title: "Anyscale alternatives for scaling LLMs", category: "AI/ML", platform: "Northflank", url: "https://northflank.com" },
    { title: "Baseten alternatives", category: "AI/ML", platform: "Northflank", url: "https://northflank.com" },
    
    // Kubernetes Articles
    { title: "Kubernetes vs Docker Swarm", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    { title: "OpenShift alternatives", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    { title: "KubeCon 2025: 27 open-source projects", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    { title: "Rancher alternatives", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    { title: "Managed Kubernetes platforms", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    { title: "Spectro Cloud alternatives", category: "Kubernetes", platform: "Northflank", url: "https://northflank.com" },
    
    // CI/CD Articles
    { title: "CircleCI vs GitHub Actions", category: "CI/CD", platform: "Northflank", url: "https://northflank.com" },
    { title: "Top 5 CircleCI alternatives", category: "CI/CD", platform: "Northflank", url: "https://northflank.com" },
    { title: "Harness alternatives", category: "CI/CD", platform: "Northflank", url: "https://northflank.com" },
    { title: "GitHub Actions alternatives", category: "CI/CD", platform: "Northflank", url: "https://northflank.com" },
    
    // DevOps Articles
    { title: "Porter alternatives", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Fly.io alternatives", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Qovery alternatives", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Koyeb alternatives", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Cloud Foundry alternatives", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Heroku alternatives 2025", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Best deployment platforms", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "Self-hosting Reflex with Docker", category: "DevOps", platform: "Northflank", url: "https://northflank.com" },
    { title: "10 Best Deployment Platforms", category: "DevOps", platform: "DEV.to", url: "https://dev.to" },
    { title: "Introducing PipeOps", category: "DevOps", platform: "Hashnode", url: "https://hashnode.com" },
    
    // Database Articles
    { title: "pgvector: Vector search in PostgreSQL", category: "Databases", platform: "Northflank", url: "https://northflank.com" },
    { title: "PostgreSQL deployment guides", category: "Databases", platform: "Northflank", url: "https://northflank.com" },
    { title: "Database best practices", category: "Databases", platform: "Northflank", url: "https://northflank.com" },
    
    // Security Articles
    { title: "Git Hooks: A Simple Guide", category: "Security", platform: "Hashnode", url: "https://hashnode.com" },
    { title: "Building Security-First Culture", category: "Security", platform: "DEV.to", url: "https://dev.to" },
    { title: "Why Startups Should Care About Security From Day Zero", category: "Security", platform: "Medium", url: "https://medium.com" },
    { title: "Secrets Management Best Practices", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
    { title: "Secret Management Tools 2023", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
    { title: "Github Secrets Complete Guide", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
    { title: "AWS Secrets Manager comparison", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
    { title: "AES Encryption Deep Dive", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
    { title: "Environment Variables Best Practices", category: "Security", platform: "Onboardbase", url: "https://onboardbase.com" },
  ];

  const filteredArticles = activeFilter === "All" 
    ? articles 
    : articles.filter(article => article.category === activeFilter);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "AI/ML": "bg-purple-500/20 border-purple-500/30 text-purple-300",
      "Kubernetes": "bg-blue-500/20 border-blue-500/30 text-blue-300",
      "CI/CD": "bg-emerald-500/20 border-emerald-500/30 text-emerald-300",
      "DevOps": "bg-teal-500/20 border-teal-500/30 text-teal-300",
      "Security": "bg-red-500/20 border-red-500/30 text-red-300",
      "Databases": "bg-cyan-500/20 border-cyan-500/30 text-cyan-300",
    };
    return colors[category] || "bg-gray-500/20 border-gray-500/30 text-gray-300";
  };

  return (
    <section id="articles" className="relative py-32 px-6 md:px-12 lg:px-24" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 mb-6">
            Technical Writing
          </div>
          <h2 className="text-4xl md:text-6xl mb-6">
            50+ Articles.{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Countless Developers Helped.
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl">
            From AI/ML deployment to Kubernetes deep-dives, creating comprehensive guides that make complex technology accessible.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400">Filter by category:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                    : "bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mb-8 text-gray-400"
        >
          Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
        </motion.div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, index) => (
            <motion.a
              key={index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <Badge className={`${getCategoryColor(article.category)} border text-xs`}>
                  {article.category}
                </Badge>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 transition-colors" />
              </div>
              <h3 className="text-lg mb-3 group-hover:text-emerald-400 transition-colors leading-snug">
                {article.title}
              </h3>
              <div className="text-sm text-gray-500">
                Published on {article.platform}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Platforms showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 p-12 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl"
        >
          <h3 className="text-2xl md:text-3xl mb-6">Published Across Leading Platforms</h3>
          <div className="flex flex-wrap gap-4">
            {["Northflank", "Hashnode", "DEV.to", "Medium", "Onboardbase", "eLearning Industry"].map((platform) => (
              <div key={platform} className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg">
                {platform}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
