import { Layout } from "@/components/layout";
import {
  HeroSection,
  ServicesSection,
  ProcessSection,
  IndustriesSection,
  WhyTechborSection,
  TestimonialsSection,
  InsightsSection,
  CTASection,
} from "@/components/sections";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <IndustriesSection />
      <WhyTechborSection />
      <TestimonialsSection />
      <InsightsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
