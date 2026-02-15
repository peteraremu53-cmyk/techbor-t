import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Techbor helped us completely rethink our approach to technology. Their team brought clarity to our digital strategy and delivered a CRM system that has transformed how we operate. Professional, efficient, and genuinely invested in our success.",
    author: "Sarah Mitchell",
    role: "Managing Director",
    company: "Sterling Financial Services",
  },
  {
    quote: "We needed technical resources quickly to support a major project. Techbor provided skilled developers who integrated seamlessly with our team and delivered exceptional work. They made scaling our capacity simple.",
    author: "James Crawford",
    role: "Chief Operating Officer",
    company: "Meridian Healthcare Group",
  },
  {
    quote: "The training Techbor delivered for our team was practical, engaging, and immediately useful. Our staff now work more effectively with Microsoft 365, and we have seen real productivity gains.",
    author: "Emma Thompson",
    role: "IT Director",
    company: "Lighthouse Retail",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
          >
            Client Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-display-sm font-bold text-navy mb-4"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-gray"
          >
            Hear from the businesses that have partnered with us to transform 
            their technology capabilities.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-cloud-white rounded-xl p-8 shadow-card border border-neutral-100"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-tech-blue/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-tech-blue text-tech-blue" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-neutral-gray mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-neutral-100 pt-4">
                <p className="font-semibold text-navy">{testimonial.author}</p>
                <p className="text-sm text-neutral-gray">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
