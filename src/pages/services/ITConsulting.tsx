import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections";
import { 
  Lightbulb, 
  ArrowRight,
  CheckCircle,
  Target,
  TrendingUp,
  Shield,
  Users,
  BarChart3,
  Compass
} from "lucide-react";
import { motion } from "framer-motion";

const offerings = [
  {
    title: "Technology Strategy Development",
    description: "Align your technology investments with business objectives through comprehensive strategic planning.",
  },
  {
    title: "Digital Transformation Roadmaps",
    description: "Chart a clear path from current state to future vision with actionable milestones and priorities.",
  },
  {
    title: "IT Architecture Assessment",
    description: "Evaluate your existing systems and infrastructure to identify opportunities for optimisation.",
  },
  {
    title: "Vendor Evaluation & Selection",
    description: "Navigate the technology marketplace with objective analysis and selection frameworks.",
  },
  {
    title: "Technology Due Diligence",
    description: "Assess technology assets and risks during mergers, acquisitions, or major investments.",
  },
  {
    title: "IT Governance Frameworks",
    description: "Establish policies, processes, and structures for effective technology management.",
  },
];

const benefits = [
  {
    icon: Target,
    title: "Clarity of Direction",
    description: "Move forward with confidence, knowing your technology investments support your business goals.",
  },
  {
    icon: TrendingUp,
    title: "Reduced Risk",
    description: "Avoid costly mistakes through informed decision-making and proven methodologies.",
  },
  {
    icon: Shield,
    title: "Vendor Independence",
    description: "Receive objective advice without the bias of selling specific products or platforms.",
  },
  {
    icon: BarChart3,
    title: "Measurable Outcomes",
    description: "Track progress against defined metrics and business value realisation.",
  },
];

const ITConsulting = () => {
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
                  <Lightbulb className="w-6 h-6 text-cloud-white" />
                </div>
                <span className="text-tech-blue font-medium text-sm uppercase tracking-wider">
                  IT Consulting
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
              >
                Strategic Technology Planning & Advisory
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-200 leading-relaxed mb-8"
              >
                Transform technology from a cost centre into a competitive advantage. 
                Our consulting services help you make informed decisions, align IT with 
                business strategy, and navigate digital transformation with confidence.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">
                    Book a Consultation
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
                <div className="flex items-center gap-3 mb-6">
                  <Compass className="w-8 h-8 text-tech-blue" />
                  <h3 className="text-xl font-bold text-cloud-white">Our Approach</h3>
                </div>
                <div className="space-y-4">
                  {["Understand your business context", "Assess current technology landscape", "Define strategic objectives", "Develop actionable roadmap", "Guide implementation"].map((step, index) => (
                    <div key={step} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-tech-blue/20 flex items-center justify-center text-sm font-bold text-tech-blue">
                        {index + 1}
                      </div>
                      <span className="text-neutral-200">{step}</span>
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
              Consulting Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray"
            >
              From strategy development to governance frameworks, we provide the 
              expertise you need to make confident technology decisions.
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
                The Value of Strategic Consulting
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-neutral-gray mb-8 leading-relaxed"
              >
                Technology decisions have long-term implications. Our consulting 
                services ensure you invest wisely, avoid common pitfalls, and build 
                a technology foundation that scales with your business.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Button variant="primary" size="lg" asChild>
                  <Link to="/contact">
                    Discuss Your Challenges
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

      {/* Engagement Models */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Flexible Engagement Models
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-neutral-gray"
            >
              We adapt our approach to match your needs, whether you require a 
              one-off assessment or ongoing strategic partnership.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Strategic Assessment",
                description: "A focused engagement to evaluate your current state and provide actionable recommendations.",
                duration: "2-4 weeks",
              },
              {
                title: "Transformation Programme",
                description: "End-to-end guidance through major technology initiatives with hands-on support.",
                duration: "3-12 months",
              },
              {
                title: "Advisory Retainer",
                description: "Ongoing access to strategic counsel and expertise as your business evolves.",
                duration: "Ongoing",
              },
            ].map((model, index) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-6 border border-neutral-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-navy">{model.title}</h3>
                  <span className="text-xs font-medium text-tech-blue bg-tech-blue/10 px-3 py-1 rounded-full">
                    {model.duration}
                  </span>
                </div>
                <p className="text-neutral-gray text-sm leading-relaxed">{model.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default ITConsulting;
