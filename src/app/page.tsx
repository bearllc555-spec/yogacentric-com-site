import { HeroBlock } from "@/templates/yogacentric/blocks/hero";
import { ServicesBlock } from "@/templates/yogacentric/blocks/services";
import { CommunityBlock } from "@/templates/yogacentric/blocks/community";
import { TrainersBlock } from "@/templates/yogacentric/blocks/trainers";
import { BenefitsBlock } from "@/templates/yogacentric/blocks/benefits";
import { PricingBlock } from "@/templates/yogacentric/blocks/pricing";
import { TestimonialsBlock } from "@/templates/yogacentric/blocks/testimonials";
import { FaqBlock } from "@/templates/yogacentric/blocks/faq";
import { ContactBlock } from "@/templates/yogacentric/blocks/contact";

export default function YogaCentricHome() {
  return (
    <>
      <HeroBlock />
      <ServicesBlock />
      <CommunityBlock />
      <TrainersBlock />
      <BenefitsBlock />
      <PricingBlock />
      <TestimonialsBlock />
      <FaqBlock />
      <ContactBlock />
    </>
  );
}
