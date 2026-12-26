import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "StudyGuideGrant | Discover. Apply. Achieve.", template: "%s | StudyGuideGrant" },
  description: "Discover verified scholarships, university admissions and global study opportunities.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title: "StudyGuideGrant", description: "Discover scholarships. Explore universities. Build your future.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
