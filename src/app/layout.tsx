import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
  description:
    "Portfolio of Haydar Aulia Rahman: Production RAG, On-Prem LLM Infrastructure, DevOps & Cloud, and Computer Vision Systems.",
  keywords: [
    "AI Infrastructure Engineer",
    "Platform Engineer",
    "Production RAG",
    "On-Prem LLM",
    "Proxmox VE",
    "DevOps",
    "Computer Vision",
    "Haydar Aulia Rahman",
  ],
  openGraph: {
    title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
    description:
      "Production RAG systems, 4-provider LLM failover, Proxmox VE bare-metal infrastructure, and hybrid edge-cloud computer vision.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
    description:
      "Production RAG systems, 4-provider LLM failover, Proxmox VE bare-metal infrastructure, and hybrid edge-cloud computer vision.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
