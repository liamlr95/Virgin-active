import type { Metadata } from "next";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "MakeReign — Ten Years (Wireframe)",
  description: "A six-chapter journey through a decade of MakeReign.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
