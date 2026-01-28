import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections";
import { 
  Users, 
  ArrowRight,
  CheckCircle,
  UserPlus,
  Building2,
  Clock,
  Shield,
  Handshake,
  Globe
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: UserPlus,
    title: "Staff Augmentation",
    description: "Quickly add skilled professionals to your existing team. They integrate seamlessly, working under your direction while we handle employment logistics.",
  },
  {
    icon: Building2,
    title: "Managed Development Teams",
    description: "Dedicated teams that operate as an extension of your organisation. We manage the team while you retain strategic control and ownership.",
  },
  {
    icon: Clock,
    title: "Project-Based Resourcing",
    description: "Purpose-built teams for specific initiatives. We assemble the right mix of skills for your project timeline and objectives.",
  },
  {
    icon: Globe,
    title: "Nearshore Delivery",
    description: "Access talent from our nearshore centres, providing cost-effective resourcing with timezone alignment and cultural compatibility.",
  },
];

const roles = [
  "Software Developers",
  "DevOps Engineers",
  "Cloud Architects",
  "Data Engineers",
  "QA Specialists",
  "Business Analysts",
  "Project Managers",
  "Scrum Masters",
  "UI/UX Designers",
  "Security Specialists",
];

const benefits = [
  {
    icon: Clock,
    title: "Rapid Scaling",
    description: "Scale your team up or down quickly to match project demands and business cycles.",
  },
  {
    icon: Shield,
    title: "Reduced Risk",
    description: "We handle employment, compliance, and HR administration, reducing your operational burden.",
  },
  {
    icon: Handshake,
    title: "Cultural Fit",
    description: "Our rigorous selection process ensures candidates align with your team culture and values.",
  },
  {
    icon: CheckCircle,
    title: "Quality Assured",
    description: "Pre-vetted professionals with verified skills and strong references from previous engagements.",
  },
];

const ResourceOutsourcing = () => {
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
                  <Users className="w-6 h-6 text-cloud-white" />
                </div>
                <span className="text-tech-blue font-medium text-sm uppercase tracking-wider">
                  Resource Outsourcing
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
              >
                Flexible Access to Skilled Professionals
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-200 leading-relaxed mb-8"
              >
                Scale your technology capabilities with vetted professionals who 
                integrate seamlessly with your team. From individual specialists 
                to managed teams, we provide the talent you need, when you need it.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">
                    Discuss Your Requirements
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
                <h3 className="text-xl font-bold text-cloud-white mb-6">Roles We Provide</h3>
                <div className="flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <span
                      key={role}
                      className="text-sm text-cloud-white bg-tech-blue/20 px-3 py-2 rounded-lg"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Models */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
            >
              Engagement Models
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Flexible Resourcing Options
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray"
            >
              Choose the engagement model that best fits your operational needs 
              and strategic objectives.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-8 border border-neutral-100"
              >
                <div className="w-12 h-12 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6 text-tech-blue" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-neutral-gray leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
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
                Why Partner With Us
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-navy mb-6"
              >
                The Techbor Resourcing Advantage
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-neutral-gray mb-6 leading-relaxed"
              >
                Unlike traditional staffing agencies, we understand technology deeply. 
                Our consultants work alongside our outsourced resources, ensuring 
                alignment with your strategic objectives and quality standards.
              </motion.p>
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-3 mb-8"
              >
                {[
                  "Technical vetting by practising professionals",
                  "Seamless integration with our consulting and delivery services",
                  "Continuous performance monitoring and feedback",
                  "Knowledge transfer and documentation standards",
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
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-cloud-white rounded-xl p-6 shadow-card"
                >
                  <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-5 h-5 text-tech-blue" />
                  </div>
                  <h3 className="font-bold text-navy mb-2">{benefit.title}</h3>
                  <p className="text-sm text-neutral-gray">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              How It Works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-neutral-gray"
            >
              A streamlined process designed to get you the right people quickly, 
              without compromising on quality.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Requirements", description: "We understand your technical needs, team dynamics, and project context." },
              { step: "2", title: "Selection", description: "We identify and vet candidates from our network of pre-qualified professionals." },
              { step: "3", title: "Onboarding", description: "Smooth integration with your team, processes, and tools." },
              { step: "4", title: "Delivery", description: "Ongoing support, performance monitoring, and adjustment as needed." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-tech-blue flex items-center justify-center text-cloud-white font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-gray">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default ResourceOutsourcing;
