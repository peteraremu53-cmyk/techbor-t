import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Target, Users, Award, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
const differentiators = [{
  icon: Target,
  title: "Outcome-Focused",
  description: "We measure success by the results you achieve, not the tools we deploy."
}, {
  icon: Users,
  title: "Partnership-Driven",
  description: "We work with you, not for you. Collaborative, transparent, and invested in your success."
}, {
  icon: Award,
  title: "Practical Expertise",
  description: "No jargon, no complexity for its own sake. Clear guidance backed by experience."
}, {
  icon: Zap,
  title: "Flexibility",
  description: "Whether you need strategic advice, a full solution build, targeted training, or additional hands on deck, we work the way you need us to."
}];
export function WhyTechborSection() {
  return <section className="section-padding bg-navy relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern" />
      </div>

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <motion.span initial={{
            opacity: 0
          }} whileInView={{
            opacity: 1
          }} viewport={{
            once: true
          }} className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block">
              Why Techbor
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
          }} className="text-3xl md:text-4xl lg:text-display-sm font-bold text-cloud-white mb-6">
              Why Techbor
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
          }} className="text-lg text-neutral-200 mb-8 leading-relaxed">
              We have delivered technology projects for businesses of all sizes, across multiple industries. We focus on what matters: better systems, stronger teams, measurable improvements.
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
              <Button variant="hero" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Differentiators Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {differentiators.map((item, index) => <motion.div key={item.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-cloud-white/5 backdrop-blur-sm rounded-xl p-6 border border-cloud-white/10">
                <div className="w-10 h-10 rounded-lg bg-tech-blue/20 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-tech-blue" />
                </div>
                <h3 className="text-lg font-bold text-cloud-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>)}
          </div>
        </div>
      </div>
    </section>;
}