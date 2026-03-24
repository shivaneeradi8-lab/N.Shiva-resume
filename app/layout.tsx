import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shiva Neeradi — Web Developer",
  description: "Personal portfolio of Shiva Neeradi, a Web Developer and Content Creator based in Nizamabad, India.",
  keywords: ["web developer", "portfolio", "Nizamabad", "frontend", "content creator"],
  openGraph: {
    title: "Shiva Neeradi — Web Developer",
    description: "Personal portfolio of Shiva Neeradi, a Web Developer and Content Creator based in Nizamabad, India.",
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
      <body style={{ background: "#121212" }}>{children}</body>
    </html>
  );
}
