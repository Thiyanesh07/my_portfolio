import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { education, profile } from "@/data";
import { StructuredData } from "@/components/seo/structured-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Thiyanesh D | AI Engineering Portfolio", template: "%s | Thiyanesh D" },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} enableColorScheme>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
        <StructuredData data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${siteConfig.url}#person`,
              name: profile.name,
              url: siteConfig.url,
              description: "Artificial Intelligence and Data Science undergraduate",
              affiliation: { "@type": "EducationalOrganization", name: education.institution },
              sameAs: [profile.social.github, profile.social.linkedin],
            },
            {
              "@type": "WebSite",
              "@id": `${siteConfig.url}#website`,
              name: `${profile.name} | AI Engineering Portfolio`,
              url: siteConfig.url,
              publisher: { "@id": `${siteConfig.url}#person` },
            },
          ],
        }} />
      </body>
    </html>
  );
}
