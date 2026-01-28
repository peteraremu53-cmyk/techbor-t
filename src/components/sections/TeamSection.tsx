import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const team = [
  {
    name: "James Mitchell",
    role: "Founder & Managing Director",
    bio: "20+ years in enterprise technology consulting. Former Accenture Director with deep expertise in digital transformation.",
    initials: "JM",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Sarah Chen",
    role: "Head of Digital Solutions",
    bio: "Cloud architecture specialist with a track record of delivering complex integrations for FTSE 250 clients.",
    initials: "SC",
    linkedin: "https://linkedin.com",
  },
  {
    name: "David Okonkwo",
    role: "Head of IT Consulting",
    bio: "Strategic advisor helping businesses align technology investments with long-term growth objectives.",
    initials: "DO",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Emma Richardson",
    role: "Head of Training & Academy",
    bio: "Former Microsoft Learning Partner lead, passionate about building technical capabilities within organisations.",
    initials: "ER",
    linkedin: "https://linkedin.com",
  },
];

const TeamSection = () => {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-max">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
          >
            Our Leadership
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-navy mb-4"
          >
            Meet the Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-gray"
          >
            Experienced professionals committed to delivering exceptional outcomes for our clients.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-cloud-white rounded-xl p-6 shadow-card border border-neutral-100 text-center group"
            >
              <Avatar className="w-24 h-24 mx-auto mb-5 ring-4 ring-tech-blue/10">
                <AvatarImage src="" alt={member.name} />
                <AvatarFallback className="bg-navy text-cloud-white text-xl font-bold">
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-bold text-navy mb-1">{member.name}</h3>
              <p className="text-sm text-tech-blue font-medium mb-3">{member.role}</p>
              <p className="text-sm text-neutral-gray leading-relaxed mb-4">
                {member.bio}
              </p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-neutral-100 text-neutral-gray hover:bg-tech-blue hover:text-cloud-white transition-colors"
                aria-label={`${member.name}'s LinkedIn profile`}
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
