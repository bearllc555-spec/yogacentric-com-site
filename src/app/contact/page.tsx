import { ContactBlock } from "@/templates/yogacentric/blocks/contact";
import { FaqBlock } from "@/templates/yogacentric/blocks/faq";

export const metadata = {
  title: "Contact | YogaCentric",
  description: "Book a class or get in touch with YogaCentric at 238 Colfax Ave, Clifton, NJ.",
};

export default function ContactPage() {
  return (
    <>
      <ContactBlock />
      <FaqBlock />
    </>
  );
}
