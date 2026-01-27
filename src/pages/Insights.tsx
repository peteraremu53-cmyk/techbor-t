import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { CTASection } from "@/components/sections";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { motion } from "framer-motion";

const articles = [
  {
    title: "Digital Transformation: Beyond the Buzzword",
    excerpt: "What digital transformation really means for mid-market businesses, and how to approach it strategically without falling into common traps.",
    category: "Strategy",
    date: "15 Jan 2026",
    readTime: "5 min read",
    href: "/insights/digital-transformation",
    featured: true,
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
  {
    title: "Cloud Migration: Getting It Right First Time",
    excerpt: "Key considerations and common pitfalls when moving your infrastructure to the cloud.",
    category: "Cloud",
    date: "28 Dec 2025",
    readTime: "8 min read",
    href: "/insights/cloud-migration",
  },
  {
    title: "Building a Technology-First Culture",
    excerpt: "How to foster innovation and digital literacy across your organisation, not just in IT.",
    category: "Leadership",
    date: "20 Dec 2025",
    readTime: "6 min read",
    href: "/insights/tech-culture",
  },
  {
    title: "CRM Implementation: Lessons from the Field",
    excerpt: "Real-world insights from successful (and unsuccessful) CRM implementations across industries.",
    category: "Technology",
    date: "15 Dec 2025",
    readTime: "7 min read",
    href: "/insights/crm-implementation",
  },
];

const categories = ["All", "Strategy", "Technology", "Operations", "Cloud", "Leadership"];

const Insights = () => {
  const featuredArticle = articles.find((a) => a.featured);
  const regularArticles = articles.filter((a) => !a.featured);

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
              Insights & Perspectives
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-display-md font-bold text-cloud-white mb-6"
            >
              Thought Leadership
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-neutral-200 leading-relaxed"
            >
              Strategic perspectives on technology, digital transformation, 
              and building effective IT capabilities. Practical insights 
              from our work with UK businesses.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-cloud-white border-b border-neutral-100">
        <div className="container-max">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "All"
                    ? "bg-navy text-cloud-white"
                    : "bg-neutral-100 text-neutral-gray hover:bg-tech-blue/10 hover:text-tech-blue"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="section-padding bg-cloud-white border-b border-neutral-100">
          <div className="container-max">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to={featuredArticle.href}
                className="group grid lg:grid-cols-2 gap-8 bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 card-hover"
              >
                <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-tech-blue/20 to-navy/20 flex items-center justify-center">
                  <span className="text-6xl font-accent font-bold text-navy/10">Featured</span>
                </div>
                <div className="p-8 lg:py-12">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-tech-blue/10 text-tech-blue text-xs font-medium">
                      {featuredArticle.category}
                    </span>
                    <span className="text-xs text-neutral-gray">Featured Article</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4 group-hover:text-tech-blue transition-colors">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-neutral-gray mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-neutral-gray mb-6">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 text-tech-blue font-medium group-hover:gap-3 transition-all">
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="section-padding bg-cloud-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={article.href}
                  className="group flex flex-col h-full bg-neutral-50 rounded-xl overflow-hidden border border-neutral-100 card-hover"
                >
                  {/* Category Bar */}
                  <div className="bg-navy/5 px-6 py-3 border-b border-neutral-100 flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-tech-blue" />
                    <span className="text-xs font-medium text-tech-blue uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-tech-blue transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-neutral-gray text-sm mb-4 leading-relaxed flex-1">
                      {article.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-neutral-gray pt-4 border-t border-neutral-100">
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

      <CTASection 
        title="Have a Topic You'd Like Us to Cover?"
        description="We're always interested in hearing what challenges you're facing. Get in touch and let us know."
        variant="minimal"
      />
    </Layout>
  );
};

export default Insights;
