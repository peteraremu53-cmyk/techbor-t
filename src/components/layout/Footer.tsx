import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { name: "IT Consulting", href: "/services/consulting" },
    { name: "Digital Solutions", href: "/services/digital-solutions" },
    { name: "IT Training & Academy", href: "/services/training" },
    { name: "Resource Outsourcing", href: "/services/outsourcing" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Insights", href: "/insights" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy text-cloud-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-tech-blue rounded-lg flex items-center justify-center">
                <span className="text-cloud-white font-accent font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-heading font-bold">Techbor</span>
            </Link>
            <p className="text-neutral-200 mb-6 max-w-sm leading-relaxed">
              Your strategic technology partner. We help businesses plan, build, 
              deploy, and scale technology for sustainable growth.
            </p>
            <p className="text-sm font-accent text-tech-blue">
              Technology. Delivered. Simply.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-600/30 flex items-center justify-center hover:bg-tech-blue transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-neutral-600/30 flex items-center justify-center hover:bg-tech-blue transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-cloud-white">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-neutral-200 hover:text-tech-blue transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-cloud-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-neutral-200 hover:text-tech-blue transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-cloud-white">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-neutral-200">
                <MapPin className="w-4 h-4 mt-0.5 text-tech-blue flex-shrink-0" />
                <span>London, United Kingdom</span>
              </li>
              <li>
                <a
                  href="mailto:hello@techbor.co.uk"
                  className="flex items-center gap-3 text-sm text-neutral-200 hover:text-tech-blue transition-colors"
                >
                  <Mail className="w-4 h-4 text-tech-blue flex-shrink-0" />
                  hello@techbor.co.uk
                </a>
              </li>
              <li>
                <a
                  href="tel:+442012345678"
                  className="flex items-center gap-3 text-sm text-neutral-200 hover:text-tech-blue transition-colors"
                >
                  <Phone className="w-4 h-4 text-tech-blue flex-shrink-0" />
                  +44 20 1234 5678
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-neutral-600/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-200">
              © {new Date().getFullYear()} Techbor Ltd. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm text-neutral-200 hover:text-tech-blue transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
