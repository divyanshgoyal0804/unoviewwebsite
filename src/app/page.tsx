import { ContactBand } from "@/components/ui";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Shift } from "@/components/home/Shift";
import { Connect } from "@/components/home/Connect";
import { Industries } from "@/components/home/Industries";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { googleVerification, pageMetadata } from "@/lib/seo";
import { SiteJsonLd } from "@/components/pages/JsonLd";

export const metadata = {
  ...pageMetadata({ ...site.defaultMeta, path: "/" }),
  verification: googleVerification(),
};

export default function HomePage() {
  return (
    <>
      <SiteJsonLd description={site.description} />
      <Hero hero={home.hero} />
      <Problem problem={home.problem} />
      <Shift shift={home.shift} />
      <Connect connect={home.connect} />
      <Industries industries={home.industries} />
      <ContactBand {...home.closing} />
    </>
  );
}
