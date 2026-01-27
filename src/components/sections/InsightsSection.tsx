import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";

const insights = [
  {
    title: "Digital Transformation: Beyond the Buzzword",
    excerpt: "What digital transformation really means for mid-market businesses, and how to approach it strategically.",
    category: "Strategy",
    date: "15 Jan 2026",
    readTime: "5 min read",
    href: "/insights/digital-transformation",
  },
  {
    title: "Building vs Buying: A Framework for Decision Making",
    excerpt: "A practical framework for deciding when to build custom solutions versus implementing off-the-shelf software.",
    category: "Technology",
    date: "10 Jan 2026",
    readTime: "7 min read",
    href: "/insights/build-vs-buy",
  },
  {
    title: "The Hidden Cost of Technical Debt",
    excerpt: "How accumulated technical shortcuts can impact your business growth and what to do about it.",
    category: "Operations",
    date: "5 Jan 2026",
    readTime: "6 min read",
    href: "/insights/technical-debt",
  },
];

export function InsightsSection() {
  return (
    <section className="section-padding bg-cloud-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl mb-6 md:mb-0">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-tech-blue font-medium text-sm uppercase tracking-wider mb-4 block"
            >
              Insights & Perspectives
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-display-sm font-bold text-navy"
            >
              Thought Leadership
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-tech-blue font-medium hover:gap-3 transition-all"
            >
              View all insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={article.href}
                className="group block h-full bg-neutral-50 rounded-xl overflow-hidden border border-neutral-100 card-hover"
              >
                {/* Category Bar */}
                <div className="bg-navy/5 px-6 py-3 border-b border-neutral-100">
                  <span className="text-xs font-medium text-tech-blue uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-tech-blue transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-neutral-gray text-sm mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-neutral-gray">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
