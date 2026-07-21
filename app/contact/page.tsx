import type { Metadata } from "next";
import { ContactForm } from "@/components/home/ContactForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Explore the fictional ${SITE.name} inquiry form and illustrative office profile in this frontend portfolio demo.`,
};

export default function ContactPage() {
  return (
    <div className="pt-4">
      <ContactForm />
    </div>
  );
}
