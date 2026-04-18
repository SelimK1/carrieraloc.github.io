import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { FooterSection } from "@/components/ui/footer-section";
import { DockWrapper } from "@/components/ui/dock-wrapper";
import { ThemeProvider } from "@/components/ui/theme-provider";

export const metadata: Metadata = {
  title: "Carrierra — Find Meaningful Internships",
  description: "Connect with internship opportunities and AI-powered learning tools.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="pb-24">{children}</main>
          <FooterSection />
          <DockWrapper />
        </ThemeProvider>
      </body>
    </html>
  );
}
