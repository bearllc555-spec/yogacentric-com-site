import { PricingBlock } from "@/templates/yogacentric/blocks/pricing";
import { FaqBlock } from "@/templates/yogacentric/blocks/faq";
import { ContactBlock } from "@/templates/yogacentric/blocks/contact";

export const metadata = {
  title: "Plans | YogaCentric",
  description: "Drop-in, class passes, and custom yoga plans at YogaCentric in Clifton, NJ.",
};

export default function PricingPage() {
  return (
    <>
      <PricingBlock />
      <FaqBlock />
      <ContactBlock />
    </>
  );
}
