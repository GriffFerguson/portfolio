import type { Metadata } from "next";
import "@/styles/global.css";
import BackgroundParallax from "@/components/BackgroundParallax/BackgroundParallax";
import Navbar from "@/components/Nav";

export const metadata: Metadata = {
  title: "GriffsVoid",
  description: "Internet void of Griffin Ferguson",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BackgroundParallax>
          {/* <Navbar/> */}
          {children}
        </BackgroundParallax>
      </body>
    </html>
  );
}
