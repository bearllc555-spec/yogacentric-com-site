import { ServicesBlock } from "@/templates/yogacentric/blocks/services";
import { PricingBlock } from "@/templates/yogacentric/blocks/pricing";
import { ContactBlock } from "@/templates/yogacentric/blocks/contact";

export const metadata = {
  title: "Services | YogaCentric",
  description: "Beginner Yoga, Gentle Flow, and signature Yoga Centric classes in Clifton, NJ.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesBlock />
      <PricingBlock />
      <ContactBlock />
    </>
  );
}
