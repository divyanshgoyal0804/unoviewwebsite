import type { Metadata } from "next";
import { contact } from "@/content/contact";
import { ContactView } from "@/components/pages/ContactView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...contact.meta, path: "/contact" });

export default function Page() {
  return (
    <ContactView
      path="/contact"
      h1={contact.h1}
      lede={contact.lede}
      whatHappens={contact.whatHappens}
      whatToHaveReady={contact.whatToHaveReady}
    />
  );
}
