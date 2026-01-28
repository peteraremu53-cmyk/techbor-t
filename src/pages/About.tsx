import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection, TeamSection } from "@/components/sections";
import { Target, Users, Award, Lightbulb, ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
const values = [{
  icon: Target,
  title: "Strategy Before Tools",
  description: "We understand your business challenges before recommending any technology. No solutions in search of problems."
}, {
  icon: Users,
  title: "Partnership Over Transactions",
  description: "We become an extension of your team, invested in your long-term success, not just the current project."
}, {
  icon: Award,
  title: "Knowledge Transfer",
  description: "We build your team's capabilities, ensuring you're empowered rather than dependent on external support."
}, {
  icon: Lightbulb,
  title: "Flexibility & Scale",
  description: "We adapt our engagement model to your needs, scaling up or down as your business requires."
}];
const principles = ["We listen more than we talk", "We recommend what's right, not what's easy to sell", "We measure success by business outcomes, not billable hours", "We share knowledge openly and build your internal capabilities", "We take ownership of our commitments", "We treat your budget as if it were our own"];
const About = () => {
  return <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-navy-dark py-20 lg:py-28">
        <div className="container-max">
          <div className="max-w-3xl">
            <motion.span initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} className="inline-block text-tech-blue font-medium text-sm uppercase tracking-wider mb-4">
              About Techbor
            </motion.span>
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.1
          }} className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6">
              A Different Kind of Technology Partner
            </motion.h1>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="text-lg text-neutral-200 leading-relaxed">
              We're not an IT support company. We're not a development shop. We're your strategic technology partner, focused on outcomes.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="bg-neutral-50 rounded-2xl p-8 md:p-10 border border-neutral-100">
              <span className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block">
                Our Mission
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
                Empowering Businesses Through Technology
              </h2>
              <p className="text-neutral-gray leading-relaxed">
                We help UK businesses harness technology as a strategic asset. 
                By combining deep technical expertise with genuine business understanding, 
                we enable our clients to compete effectively, operate efficiently, 
                and grow sustainably.
              </p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="bg-navy rounded-2xl p-8 md:p-10">
              <span className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block">
                Our Vision
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-cloud-white mb-4">
                The Partner of Choice for Growing Businesses
              </h2>
              <p className="text-neutral-200 leading-relaxed">
                We aspire to be the technology partner that ambitious businesses 
                turn to when they're ready to stop treating IT as a cost centre 
                and start leveraging it as a competitive advantage.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span initial={{
            opacity: 0
          }} whileInView={{
            opacity: 1
          }} viewport={{
            once: true
          }} className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block">
              What Drives Us
            </motion.span>
            <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Our Core Values
            </motion.h2>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }} className="text-lg text-neutral-gray">
              These principles guide every engagement, every recommendation, 
              and every line of code we write.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => <motion.div key={value.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-cloud-white rounded-xl p-6 shadow-card border border-neutral-100">
                <div className="w-12 h-12 rounded-lg bg-tech-blue/10 flex items-center justify-center mb-5">
                  <value.icon className="w-6 h-6 text-tech-blue" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{value.title}</h3>
                <p className="text-sm text-neutral-gray leading-relaxed">
                  {value.description}
                </p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Consultancy Mindset */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.span initial={{
              opacity: 0
            }} whileInView={{
              opacity: 1
            }} viewport={{
              once: true
            }} className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block">
                Our Approach
              </motion.span>
              <motion.h2 initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.1
            }} className="text-3xl md:text-4xl font-bold text-navy mb-6">
                The Consultancy Mindset
              </motion.h2>
              <motion.p initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.2
            }} className="text-neutral-gray mb-6 leading-relaxed">
                We bring the strategic thinking of a top-tier consultancy 
                with the practical delivery capability of a technology partner. 
                This means you get thoughtful recommendations backed by the 
                ability to execute.
              </motion.p>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: 0.3
            }}>
                <Button variant="primary" size="lg" asChild>
                  <Link to="/contact">
                    Start a Conversation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <motion.div initial={{
            opacity: 0,
            scale: 0.95
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100">
              <h3 className="text-xl font-bold text-navy mb-6">Our Principles</h3>
              <ul className="space-y-4">
                {principles.map(principle => <li key={principle} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-600">{principle}</span>
                  </li>)}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <TeamSection />

      <CTASection title="Ready to Partner with Us?" description="We'd love to learn about your business and discuss how we can help you achieve your technology goals." />
    </Layout>;
};
export default About;