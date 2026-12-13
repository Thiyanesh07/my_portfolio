import type { Metadata } from "next";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { ChapterPreview } from "@/components/sections/chapter-preview";
import { navigation, profile } from "@/data";
import { siteConfig } from "@/lib/site";

const title = "Thiyanesh D | AI Engineering Portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteConfig.url, title, description: siteConfig.description, siteName: siteConfig.name },
  twitter: { card: "summary", title, description: siteConfig.description },
};

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader navigation={navigation} initials={profile.initials} />
      <ChapterPreview />
    </>
  );
}
