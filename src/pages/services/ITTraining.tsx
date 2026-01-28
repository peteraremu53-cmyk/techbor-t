import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections";
import { 
  GraduationCap, 
  ArrowRight,
  CheckCircle,
  BookOpen,
  Users,
  Award,
  Target,
  Briefcase,
  Lightbulb
} from "lucide-react";
import { motion } from "framer-motion";

const programmes = [
  {
    title: "Technical Skills Training",
    description: "Hands-on training in modern technologies, frameworks, and development practices.",
    topics: ["Cloud Technologies", "Software Development", "Data & Analytics", "Cybersecurity Fundamentals"],
  },
  {
    title: "Leadership Development",
    description: "Equip technology leaders with the skills to drive transformation and manage teams effectively.",
    topics: ["IT Management", "Agile Leadership", "Change Management", "Stakeholder Communication"],
  },
  {
    title: "Certification Programmes",
    description: "Prepare your team for industry-recognised certifications with structured learning paths.",
    topics: ["AWS Certifications", "Azure Certifications", "Scrum Master", "Project Management"],
  },
  {
    title: "Bespoke Workshops",
    description: "Customised training sessions designed around your specific technology stack and challenges.",
    topics: ["Platform-Specific Training", "Process Improvement", "Tool Adoption", "Best Practices"],
  },
];

const benefits = [
  {
    icon: Target,
    title: "Practical Application",
    description: "Training designed for immediate application, not just theoretical knowledge.",
  },
  {
    icon: Users,
    title: "Team Alignment",
    description: "Build shared understanding and consistent practices across your organisation.",
  },
  {
    icon: Award,
    title: "Recognised Credentials",
    description: "Industry certifications that validate expertise and advance careers.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Growth",
    description: "Ongoing learning paths that evolve with technology and business needs.",
  },
];

const deliveryFormats = [
  {
    title: "On-Site Workshops",
    description: "Intensive, hands-on sessions delivered at your location for maximum engagement and team cohesion.",
  },
  {
    title: "Virtual Training",
    description: "Live, instructor-led sessions delivered remotely with interactive exercises and real-time support.",
  },
  {
    title: "Blended Learning",
    description: "Combination of self-paced modules and live sessions for flexible, comprehensive learning.",
  },
  {
    title: "Coaching & Mentoring",
    description: "One-on-one or small group guidance for accelerated development and personalised support.",
  },
];

const ITTraining = () => {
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
                  <GraduationCap className="w-6 h-6 text-cloud-white" />
                </div>
                <span className="text-tech-blue font-medium text-sm uppercase tracking-wider">
                  IT Training & Academy
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
              >
                Build Lasting Internal Capabilities
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-200 leading-relaxed mb-8"
              >
                Empower your team with the skills they need to drive innovation and 
                maintain your technology investments. Our training programmes combine 
                practical expertise with industry-recognised certifications.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">
                    Explore Training Options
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
                  <BookOpen className="w-8 h-8 text-tech-blue" />
                  <h3 className="text-xl font-bold text-cloud-white">Our Philosophy</h3>
                </div>
                <p className="text-neutral-200 mb-6">
                  We believe in knowledge transfer, not dependency creation. Our training 
                  programmes are designed to build self-sufficient teams who can evolve 
                  and adapt without ongoing external support.
                </p>
                <div className="space-y-3">
                  {["Practical, hands-on learning", "Real-world case studies", "Ongoing support resources", "Measurable skill development"].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent-green" />
                      <span className="text-neutral-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Training Programmes */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
            >
              Our Programmes
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Training That Delivers Results
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-gray"
            >
              From technical skills to leadership development, our programmes are 
              designed to create measurable capability improvements.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programmes.map((programme, index) => (
              <motion.div
                key={programme.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-8 border border-neutral-100"
              >
                <h3 className="text-xl font-bold text-navy mb-3">{programme.title}</h3>
                <p className="text-neutral-gray mb-6">{programme.description}</p>
                <div className="flex flex-wrap gap-2">
                  {programme.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-sm bg-tech-blue/10 text-tech-blue px-3 py-1 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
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
                Why Invest in Training
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-navy mb-6"
              >
                The Value of Capability Building
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-neutral-gray mb-8 leading-relaxed"
              >
                Technology investments deliver greatest value when your team can 
                fully leverage them. Our training ensures your people are equipped 
                to maintain, evolve, and innovate with your technology stack.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Button variant="primary" size="lg" asChild>
                  <Link to="/contact">
                    Discuss Training Needs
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

      {/* Delivery Formats */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-navy mb-4"
            >
              Flexible Delivery Options
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-neutral-gray"
            >
              We adapt our delivery to suit your team's schedule, location, and 
              learning preferences.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryFormats.map((format, index) => (
              <motion.div
                key={format.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-50 rounded-xl p-6 border border-neutral-100 text-center"
              >
                <h3 className="text-lg font-bold text-navy mb-3">{format.title}</h3>
                <p className="text-neutral-gray text-sm leading-relaxed">{format.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default ITTraining;
