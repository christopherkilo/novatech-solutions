import type { Metadata } from "next";
import { ContactForm } from "@/components/home/ContactForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name} — form, office details, and map placeholder.`,
};

export default function ContactPage() {
  return (
    <div className="pt-4">
      <ContactForm />
    </div>
  );
}
