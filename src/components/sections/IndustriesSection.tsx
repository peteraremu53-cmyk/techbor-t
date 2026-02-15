import { Building2, Briefcase, Heart, ShoppingBag, Landmark, Factory } from "lucide-react";
import { motion } from "framer-motion";

const industries = [
  { icon: Briefcase, name: "Professional Services" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: Heart, name: "Healthcare" },
  { icon: Landmark, name: "Finance" },
  { icon: Building2, name: "Education" },
  { icon: Factory, name: "Technology Startups" },
];

export function IndustriesSection() {
  return (
    <section className="section-padding bg-cloud-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
            >
              Industries We Serve
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-display-sm font-bold text-navy mb-6"
            >
              Industries We Support
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray mb-6 leading-relaxed"
            >
              We work with businesses across sectors including professional services, retail, healthcare, finance, education, and technology startups. Our consultancy approach means we adapt to your industry and context, not the other way around.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-neutral-gray leading-relaxed"
            >
              From small enterprises scaling up to established companies modernising operations, we bring the right expertise at the right time.
            </motion.p>
          </div>

          {/* Industries Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-6 text-center border border-neutral-100 hover:border-tech-blue/30 hover:shadow-soft transition-all cursor-default"
              >
                <div className="w-12 h-12 mx-auto rounded-lg bg-tech-blue/10 flex items-center justify-center mb-3">
                  <industry.icon className="w-6 h-6 text-tech-blue" />
                </div>
                <span className="text-sm font-medium text-navy">{industry.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
