import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import DotGridBackground from "@/components/ui/DotGridBackground";

export const metadata: Metadata = {
  title: "Gursimran — UX/UI Designer",
  description: "I craft human centred experiences — which basically means I spend a lot of time arguing that three pixels matters.",
  openGraph: {
    title: "Gursimran — UX/UI Designer",
    description: "I craft human centred experiences.",
    url: "https://gursimran.com",
    siteName: "Gursimran Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {/* Global fixed-layer UI — renders on every page automatically */}
          <CustomCursor />
          <DotGridBackground />
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
