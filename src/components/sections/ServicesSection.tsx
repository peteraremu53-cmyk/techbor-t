import { Link } from "react-router-dom";
import { 
  Lightbulb, 
  Code2, 
  GraduationCap, 
  Users,
  ArrowRight 
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Lightbulb,
    title: "IT Consulting",
    description: "Strategic guidance to align technology with your business goals. From system audits to cloud planning, we help you make smarter decisions.",
    href: "/services/consulting",
    features: ["Technology Strategy", "Digital Roadmaps", "Cloud & Infrastructure Planning"],
  },
  {
    icon: Code2,
    title: "Digital Solutions Delivery",
    description: "We design, build, and deploy working solutions. Web applications, custom software, CRM deployment, automation systems built to solve your challenges.",
    href: "/services/digital-solutions",
    features: ["Custom Development", "Cloud Solutions", "CRM & ERP Deployment"],
  },
  {
    icon: GraduationCap,
    title: "IT Training & Academy",
    description: "Upskill your team with tailored training in Microsoft 365, cloud technologies, cybersecurity, and digital tools. Practical, business-focused learning.",
    href: "/services/training",
    features: ["Microsoft 365 Training", "Cloud Training", "Security Awareness"],
  },
  {
    icon: Users,
    title: "Resource Outsourcing",
    description: "Access skilled developers, IT consultants, project managers, and engineers on demand. Scale your technical capacity without the overhead.",
    href: "/services/outsourcing",
    features: ["Contract Developers", "IT Consultants", "Project Managers"],
  },
];

export function ServicesSection() {
  return (
    <section className="section-padding bg-cloud-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-display-sm font-bold text-navy mb-4"
          >
            What We Do
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-gray"
          >
            Techbor helps businesses plan, build, deploy, and scale technology through strategic consulting, 
            digital delivery, and professional training, all as one integrated partnership.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={service.href}
                className="group block h-full bg-cloud-white rounded-xl border border-neutral-100 p-6 shadow-card card-hover"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-5 group-hover:bg-tech-blue transition-colors">
                  <service.icon className="w-6 h-6 text-tech-blue group-hover:text-cloud-white transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-tech-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-gray text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-neutral-600 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <div className="flex items-center gap-2 text-tech-blue text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
