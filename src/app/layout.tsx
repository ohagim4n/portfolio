import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav — Web Developer",
  description:
    "Portfolio of Pranav, a Web Developer from Malappuram, Kerala, India crafting fast, responsive, and modern web experiences.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts: Space Grotesk (Headings), Inter (Body), JetBrains Mono (Labels & Tags) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700;800&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#07070c] text-[#b4b4c4] antialiased selection:bg-[#8b5cf6]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
