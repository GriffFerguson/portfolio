import type { Metadata } from "next";
import "@/styles/global.scss";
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
        {children}
      </body>
    </html>
  );
}
