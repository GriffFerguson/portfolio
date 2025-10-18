import type { Metadata } from "next";
import "@/styles/global.scss";
import Navbar from "@/components/Nav";

export const metadata: Metadata = {
  title: "Griffin Ferguson Design",
  description: "Lighting design by Griffin Ferguson",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
