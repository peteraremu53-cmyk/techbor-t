import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryCTA?: string;
  primaryHref?: string;
  secondaryCTA?: string;
  secondaryHref?: string;
  variant?: "default" | "minimal";
}

export function CTASection({
  title = "Ready to Transform Your Technology Strategy?",
  description = "Let's have a conversation about your business goals and how technology can help you achieve them.",
  primaryCTA = "Book a Consultation",
  primaryHref = "/contact",
  secondaryCTA = "Call Us",
  secondaryHref = "tel:+442012345678",
  variant = "default",
}: CTASectionProps) {
  if (variant === "minimal") {
    return (
      <section className="py-12 bg-neutral-50 border-y border-neutral-100">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-navy mb-1">{title}</h3>
              <p className="text-neutral-gray">{description}</p>
            </div>
            <Button variant="primary" size="lg" asChild>
              <Link to={primaryHref}>
                {primaryCTA}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-gradient-to-br from-tech-blue to-navy relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern" />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-display-sm font-bold text-cloud-white mb-6">
            {title}
          </h2>
          <p className="text-lg text-neutral-200 mb-8 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild className="bg-cloud-white text-navy hover:bg-neutral-100">
              <Link to={primaryHref}>
                {primaryCTA}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href={secondaryHref}>
                <Phone className="w-5 h-5" />
                {secondaryCTA}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
