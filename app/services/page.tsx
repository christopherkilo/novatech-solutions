import type { Metadata } from "next";
import { ServiceCards } from "@/components/home/ServiceCards";
import { CtaBand } from "@/components/home/CtaBand";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description: `Illustrative ${SITE.name} service offerings for managed IT, repair, networking, cybersecurity, websites, and cloud.`,
};

export default function ServicesPage() {
  return (
    <>
      <div className="gradient-hero border-b border-border pt-10">
        <ServiceCards headingLevel="h1" />
      </div>
      <CtaBand />
    </>
  );
}
