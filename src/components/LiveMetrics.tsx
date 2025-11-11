import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "motion/react";
import { useRef, useEffect } from "react";
import { Users, FileText, Briefcase, Rocket, TrendingUp } from "lucide-react";

interface MetricCardProps {
  icon: any;
  value: number;
  suffix?: string;
  label: string;
  color: string;
  delay: number;
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
  const display = useTransform(springValue, (latest) => 
    Math.floor(latest).toLocaleString() + suffix
  );

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, { duration: 2, delay: 0.5 });
    }
  }, [isInView, motionValue, value]);

  return (
    <motion.div ref={ref} className="text-4xl md:text-5xl lg:text-6xl tabular-nums">
      {display}
    </motion.div>
  );
}

function MetricCard({ icon: Icon, value, suffix, label, color, delay }: MetricCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative group"
    >
      {/* Card */}
      <div className="relative p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-500 overflow-hidden">
        {/* Gradient overlay on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />

        {/* Animated border */}
        <motion.div
          className={`absolute inset-0 rounded-2xl`}
          style={{
            background: `linear-gradient(90deg, transparent, ${color.split(' ')[1]}, transparent)`,
          }}
          initial={{ x: "-100%" }}
          animate={isInView ? { x: "100%" } : {}}
          transition={{ duration: 2, delay: delay + 1, repeat: Infinity, repeatDelay: 3 }}
          opacity={0.3}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className={`w-12 h-12 mb-4 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>

          {/* Value with animation */}
          <div className={`mb-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
            <AnimatedCounter value={value} suffix={suffix} />
          </div>

          {/* Label */}
          <div className="text-sm text-gray-400">{label}</div>

          {/* Trend indicator */}
          <motion.div
            className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </motion.div>
        </div>

        {/* Pulse effect */}
        <motion.div
          className={`absolute -inset-[1px] bg-gradient-to-r ${color} rounded-2xl opacity-0 blur-lg -z-10`}
          animate={isInView ? { opacity: [0, 0.2, 0] } : {}}
          transition={{ duration: 2, delay: delay + 1, repeat: Infinity, repeatDelay: 3 }}
        />
      </div>
    </motion.div>
  );
}

export function LiveMetrics() {
  const metrics = [
    {
      icon: Users,
      value: 10000,
      suffix: "+",
      label: "Developers Reached",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: FileText,
      value: 50,
      suffix: "+",
      label: "Technical Articles",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Briefcase,
      value: 4,
      suffix: "",
      label: "Companies Transformed",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Rocket,
      value: 1,
      suffix: "",
      label: "Startup Founded",
      color: "from-blue-500 to-purple-500",
    },
  ];

  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-transparent via-white/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Grid of metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              {...metric}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
