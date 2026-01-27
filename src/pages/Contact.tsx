import { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  MessageSquare
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@techbor.co.uk",
    href: "mailto:hello@techbor.co.uk",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+44 20 1234 5678",
    href: "tel:+442012345678",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "London, United Kingdom",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
  },
];

const consultationTopics = [
  "Technology Strategy",
  "Digital Transformation",
  "Cloud Migration",
  "Custom Development",
  "Team Augmentation",
  "IT Training",
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    topic: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Message sent successfully",
      description: "We'll be in touch within 24 hours to discuss your needs.",
    });
    
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      topic: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
              Get in Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
            >
              Let's Start a Conversation
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-200 leading-relaxed"
            >
              Whether you're exploring options, facing a specific challenge, 
              or ready to start a project — we're here to help. No sales pitch, 
              just a genuine conversation about your needs.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-neutral-50 rounded-2xl p-8 md:p-10 border border-neutral-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-tech-blue" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy">Book a Consultation</h2>
                </div>
                <p className="text-neutral-gray mb-8">
                  Fill out the form below and we'll get back to you within 24 hours 
                  to schedule a conversation.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="bg-cloud-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
                        Work Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.co.uk"
                        className="bg-cloud-white"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-navy mb-2">
                        Company Name *
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        placeholder="Your Company Ltd"
                        className="bg-cloud-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+44 7700 900000"
                        className="bg-cloud-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="topic" className="block text-sm font-medium text-navy mb-2">
                      What would you like to discuss? *
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      required
                      className="w-full h-10 px-3 rounded-md border border-input bg-cloud-white text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a topic</option>
                      {consultationTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">
                      Tell us about your challenge *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Briefly describe your current situation and what you're hoping to achieve..."
                      rows={5}
                      className="bg-cloud-white resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="xl"
                    className="w-full sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="bg-neutral-50 rounded-xl p-5 border border-neutral-100"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-tech-blue/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-tech-blue" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-gray mb-1">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="font-medium text-navy hover:text-tech-blue transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium text-navy">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* What to Expect */}
              <div className="bg-navy rounded-xl p-6">
                <h3 className="text-lg font-bold text-cloud-white mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3">
                  {[
                    "A genuine conversation, not a sales pitch",
                    "Understanding of your unique challenges",
                    "Honest assessment of how we can help",
                    "Clear next steps if we're a good fit",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-neutral-200">
                      <CheckCircle className="w-4 h-4 text-accent-green flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
