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

const SITE_URL = "https://haydar.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
  description:
    "Portfolio of Haydar Aulia Rahman: Production RAG, On-Prem LLM Infrastructure, DevOps & Cloud, and Computer Vision Systems.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "AI Infrastructure Engineer",
    "Platform Engineer",
    "AI Application Engineer",
    "Production RAG",
    "On-Prem LLM",
    "Proxmox VE",
    "DevOps",
    "Cloud Engineer",
    "Computer Vision",
    "Haydar Aulia Rahman",
  ],
  authors: [{ name: "Haydar Aulia Rahman", url: SITE_URL }],
  creator: "Haydar Aulia Rahman",
  openGraph: {
    title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
    description:
      "Production RAG systems, 4-provider LLM failover, Proxmox VE bare-metal infrastructure, and hybrid edge-cloud computer vision.",
    url: SITE_URL,
    siteName: "Haydar Aulia Rahman",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/hero-scene.jpg",
        width: 1200,
        height: 630,
        alt: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haydar Aulia Rahman — AI Infrastructure & Platform Engineer",
    description:
      "Production RAG systems, 4-provider LLM failover, Proxmox VE bare-metal infrastructure, and hybrid edge-cloud computer vision.",
    images: ["/hero-scene.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Haydar Aulia Rahman",
  url: SITE_URL,
  image: `${SITE_URL}/haydar-portrait.jpg`,
  jobTitle: "AI Infrastructure & Platform Engineer",
  sameAs: [
    "https://github.com/Haydar13D",
    "https://linkedin.com/in/haydar-aulia-rahman",
  ],
  knowsAbout: [
    "Production RAG",
    "On-Prem LLM",
    "Proxmox VE",
    "Linux System Administration",
    "DevSecOps",
    "Cloud Computing",
    "FastAPI",
    "Docker",
    "Terraform",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
