import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections";
import { 
  Lightbulb, 
  Code2, 
  GraduationCap, 
  Users, 
  ArrowRight,
  CheckCircle,
  Layers
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Lightbulb,
    title: "IT Consulting",
    description: "Strategic technology planning and advisory services to align IT with your business objectives and drive meaningful outcomes.",
    href: "/services/consulting",
    features: [
      "Technology strategy development",
      "Digital transformation roadmaps",
      "IT architecture assessment",
      "Vendor evaluation and selection",
      "Technology due diligence",
      "IT governance frameworks",
    ],
  },
  {
    icon: Code2,
    title: "Digital Solutions Delivery",
    description: "Custom software development and system integration that transforms your vision into reliable, scalable solutions.",
    href: "/services/digital-solutions",
    features: [
      "Custom application development",
      "Cloud migration and optimisation",
      "System integration",
      "API development",
      "Legacy modernisation",
      "DevOps implementation",
    ],
  },
  {
    icon: GraduationCap,
    title: "IT Training & Academy",
    description: "Professional development programmes designed to upskill your team and build lasting internal capabilities.",
    href: "/services/training",
    features: [
      "Technical skills training",
      "Leadership development",
      "Certification programmes",
      "Bespoke workshops",
      "Continuous learning paths",
      "Knowledge transfer sessions",
    ],
  },
  {
    icon: Users,
    title: "Resource Outsourcing",
    description: "Flexible access to skilled technology professionals to scale your team exactly when you need it.",
    href: "/services/outsourcing",
    features: [
      "Staff augmentation",
      "Managed development teams",
      "Project-based resourcing",
      "Specialist contractors",
      "Team extension services",
      "Nearshore delivery",
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-navy-dark py-20 lg:py-28">
        <div className="container-max">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block text-tech-blue font-medium text-sm uppercase tracking-wider mb-4"
            >
              Our Services
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
            >
              Full-Spectrum Technology Partnership
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-200 leading-relaxed"
            >
              Unlike fragmented IT vendors, we deliver consulting, development, 
              training, and resourcing as one integrated partnership — ensuring 
              continuity, accountability, and real results.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Integrated Model */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
              >
                The Techbor Advantage
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-navy mb-6"
              >
                One Partner. Complete Capability.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-neutral-gray mb-6 leading-relaxed"
              >
                Traditional approaches to technology involve multiple vendors: 
                consultants who advise but don't build, developers who build 
                but don't understand business context, and trainers brought in 
                after the fact.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-neutral-gray mb-8 leading-relaxed"
              >
                We believe there's a better way. Our integrated model means 
                one team understands your entire journey — from strategy through 
                execution to ongoing support.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Button variant="primary" size="lg" asChild>
                  <Link to="/contact">
                    Discuss Your Needs
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-cloud-white rounded-2xl p-8 shadow-elevated border border-neutral-100"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-tech-blue flex items-center justify-center">
                  <Layers className="w-6 h-6 text-cloud-white" />
                </div>
                <h3 className="text-xl font-bold text-navy">Integrated Delivery</h3>
              </div>
              <div className="space-y-4">
                {["Consult", "Build", "Deploy", "Train", "Support"].map((step, index) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center text-sm font-bold text-accent-green">
                      {index + 1}
                    </div>
                    <span className="font-medium text-navy">{step}</span>
                    {index < 4 && (
                      <div className="flex-1 border-t border-dashed border-neutral-200" />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-gray mt-6 pt-6 border-t border-neutral-100">
                Seamless handoffs, consistent context, and complete accountability 
                throughout your technology journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-tech-blue/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-tech-blue" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-navy">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-lg text-neutral-gray mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Button variant="outline-blue" size="lg" asChild>
                    <Link to={service.href}>
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className={`bg-neutral-50 rounded-xl p-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h4 className="font-semibold text-navy mb-4">What's Included</h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-neutral-600">
                        <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Services;
