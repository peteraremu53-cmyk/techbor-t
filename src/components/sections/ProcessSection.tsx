import { Search, Hammer, Rocket, GraduationCap, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Search,
    title: "Consult",
    description: "We listen, assess, and define what success looks like for your business.",
    color: "bg-tech-blue",
  },
  {
    icon: Hammer,
    title: "Build",
    description: "We create solutions tailored to your needs, whether that is a roadmap, a system, or a strategy.",
    color: "bg-navy",
  },
  {
    icon: Rocket,
    title: "Deploy",
    description: "We implement and integrate technology smoothly into your operations.",
    color: "bg-tech-blue",
  },
  {
    icon: GraduationCap,
    title: "Train",
    description: "We ensure your people are confident using new systems and tools.",
    color: "bg-navy",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "We stay with you, providing ongoing guidance and technical expertise as you grow.",
    color: "bg-accent-green",
  },
];

export function ProcessSection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
          >
            How We Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-display-sm font-bold text-navy mb-4"
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-gray"
          >
            Our approach is straightforward and focused on outcomes.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-tech-blue via-navy to-accent-green" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Icon Circle */}
                <div className={`relative z-10 w-[80px] h-[80px] mx-auto rounded-full ${step.color} flex items-center justify-center shadow-lg mb-6`}>
                  <step.icon className="w-8 h-8 text-cloud-white" />
                </div>

                {/* Step Number */}
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-xs font-bold text-cloud-white bg-navy-dark px-2 py-0.5 rounded-full">
                  {index + 1}
                </span>

                {/* Content */}
                <h3 className="text-xl font-bold text-navy mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-gray leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
