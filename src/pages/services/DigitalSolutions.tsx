import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections";
import { 
  Code2, 
  ArrowRight,
  CheckCircle,
  Cloud,
  Database,
  Workflow,
  Zap,
  Settings,
  GitBranch
} from "lucide-react";
import { motion } from "framer-motion";

const offerings = [
  {
    title: "Custom Application Development",
    description: "Purpose-built software solutions designed to address your unique business challenges and workflows.",
  },
  {
    title: "Cloud Migration & Optimisation",
    description: "Move to the cloud strategically, optimising for performance, cost, and security.",
  },
  {
    title: "System Integration",
    description: "Connect disparate systems to create seamless data flows and unified processes.",
  },
  {
    title: "API Development",
    description: "Build robust APIs that enable connectivity, automation, and ecosystem expansion.",
  },
  {
    title: "Legacy Modernisation",
    description: "Transform outdated systems into modern, maintainable platforms without disrupting operations.",
  },
  {
    title: "DevOps Implementation",
    description: "Establish automated pipelines, infrastructure as code, and continuous delivery practices.",
  },
];

const technologies = [
  { name: "Cloud Platforms", items: ["AWS", "Azure", "Google Cloud"] },
  { name: "Development", items: ["React", "Node.js", ".NET", "Python"] },
  { name: "Data", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { name: "DevOps", items: ["Docker", "Kubernetes", "Terraform"] },
];

const process = [
  {
    icon: Workflow,
    title: "Discovery & Design",
    description: "We begin by understanding your requirements, constraints, and vision to design the optimal solution architecture.",
  },
  {
    icon: GitBranch,
    title: "Agile Development",
    description: "Iterative development with regular demos and feedback cycles ensures the solution evolves with your needs.",
  },
  {
    icon: Settings,
    title: "Quality Assurance",
    description: "Rigorous testing, code reviews, and security assessments ensure reliability and performance.",
  },
  {
    icon: Zap,
    title: "Deployment & Support",
    description: "Smooth deployment with documentation, training, and ongoing support to ensure adoption and success.",
  },
];

const DigitalSolutions = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-navy-dark py-20 lg:py-28">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-12 h-12 rounded-lg bg-tech-blue flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-cloud-white" />
                </div>
                <span className="text-tech-blue font-medium text-sm uppercase tracking-wider">
                  Digital Solutions
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
              >
                Custom Software & System Integration
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-200 leading-relaxed mb-8"
              >
                Transform your vision into reliable, scalable digital solutions. 
                From custom applications to cloud migrations and system integrations, 
                we deliver technology that drives measurable business outcomes.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">
                    Discuss Your Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="hero-outline" size="xl" asChild>
                  <Link to="/services">View All Services</Link>
                </Button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="bg-cloud-white/5 backdrop-blur-sm rounded-2xl p-8 border border-cloud-white/10">
                <h3 className="text-xl font-bold text-cloud-white mb-6">Technologies We Use</h3>
                <div className="space-y-6">
                  {technologies.map((tech) => (
                    <div key={tech.name}>
                      <span className="text-sm text-neutral-400 mb-2 block">{tech.name}</span>
                      <div className="flex flex-wrap gap-2">
                        {tech.items.map((item) => (
                          <span
                            key={item}
                            className="text-sm text-cloud-white bg-tech-blue/20 px-3 py-1 rounded-full"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
            >
              Our Offerings
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Digital Solutions Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray"
            >
              End-to-end delivery capabilities to build, integrate, and modernise 
              your technology infrastructure.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((offering, index) => (
              <motion.div
                key={offering.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-6 border border-neutral-100"
              >
                <h3 className="text-lg font-bold text-navy mb-3">{offering.title}</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">{offering.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max">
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
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Our Development Process
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray"
            >
              A proven methodology that balances speed with quality, ensuring 
              predictable outcomes and stakeholder alignment.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cloud-white rounded-xl p-6 shadow-card relative"
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-tech-blue flex items-center justify-center text-cloud-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-4 mt-2">
                  <step.icon className="w-5 h-5 text-tech-blue" />
                </div>
                <h3 className="font-bold text-navy mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-gray">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
              >
                The Techbor Difference
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-navy mb-6"
              >
                More Than Just Development
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-neutral-gray mb-6 leading-relaxed"
              >
                Many agencies can write code. Few understand your business context, 
                train your team, and remain accountable for long-term success. 
                Our integrated model means we're invested in outcomes, not just deliverables.
              </motion.p>
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-3 mb-8"
              >
                {[
                  "Solutions designed with your business goals in mind",
                  "Knowledge transfer built into every engagement",
                  "Ongoing support and continuous improvement",
                  "Single point of accountability",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-600">{item}</span>
                  </li>
                ))}
              </motion.ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Button variant="primary" size="lg" asChild>
                  <Link to="/contact">
                    Start Your Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100"
            >
              <h3 className="text-xl font-bold text-navy mb-6">Project Types We Excel At</h3>
              <div className="space-y-4">
                {[
                  { icon: Database, label: "Enterprise Applications" },
                  { icon: Cloud, label: "Cloud-Native Solutions" },
                  { icon: Workflow, label: "Process Automation" },
                  { icon: Settings, label: "System Integrations" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-4 bg-cloud-white rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-tech-blue" />
                    </div>
                    <span className="font-medium text-navy">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default DigitalSolutions;
