import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matthewmosher.dev"),
  title: "Matthew Mosher — Computer Engineering Portfolio",
  description:
    "ASIC architecture, RTL design, high-speed PCB engineering, and embedded systems portfolio of Matthew Mosher (UC Santa Cruz, M.S. CSE / B.S. CE).",
  openGraph: {
    title: "Matthew Mosher — Computer Engineering Portfolio",
    description:
      "Hardware in the Wild: ASIC accelerators, Chisel/Scala RTL generators, high-speed PCBs, and embedded systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="paper-grain min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
