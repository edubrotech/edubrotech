import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://edubrotech.com";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F1722" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1722" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rakesh Singh Bajetha | Engineering Manager, Technical Lead & Backend Architect",
    template: "%s | Rakesh Singh Bajetha • EduBroTech",
  },
  description:
    "Engineering Manager, Technical Lead & Backend Architect with 10+ years scaling SaaS across E-Commerce, Cybersecurity, PropTech, and Hospitality. Handling 2M+ runtime concurrency and 10M+ daily events.",
  keywords: [
    "Rakesh Singh Bajetha",
    "Engineering Manager",
    "Technical Lead",
    "Backend Architect",
    "Microservices Architecture",
    "Event-Driven Architecture",
    "Apache Kafka",
    "FastAPI",
    "Python",
    "Stripe 3DS",
    "Tamara BNPL",
    "GCP",
    "Kubernetes",
    "Agentic AI",
    "LangGraph",
    "EduBroTech",
  ],
  authors: [{ name: "Rakesh Singh Bajetha", url: siteUrl }],
  creator: "Rakesh Singh Bajetha",
  publisher: "EduBroTech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Rakesh Singh Bajetha | Engineering Manager & Backend Architect",
    description:
      "10+ years delivering scalable SaaS: 2M+ runtime concurrency on GCP, 10M+ daily events on Kafka, and multi-gateway fintech payment rails.",
    url: siteUrl,
    siteName: "Rakesh Singh Bajetha • EduBroTech",
    images: [
      {
        url: "/images/edubrotech.jpg",
        width: 800,
        height: 800,
        alt: "Rakesh Singh Bajetha - Engineering Manager & Backend Architect",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Singh Bajetha | Engineering Manager & Backend Architect",
    description:
      "10+ years scaling SaaS, 2M+ runtime concurrency, 10M+ daily emails, and high-velocity engineering squad leadership.",
    images: ["/images/edubrotech.jpg"],
    creator: "@edubrotech",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/images/edubrotech.jpg", sizes: "800x800", type: "image/jpeg" },
    ],
    apple: [
      { url: "/images/edubrotech.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
    shortcut: "/icon.svg",
  },
  category: "technology",
};

// Organization & Person JSON-LD Schema for Google Search
const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Rakesh Singh Bajetha",
      jobTitle: "Engineering Manager | Technical Lead | Backend Architect",
      email: "ritesh_rjit@yahoo.com",
      telephone: "+91-8860371171",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi",
        addressCountry: "India",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "The Rustamji Institute of Technology (RJIT), Gwalior",
      },
      sameAs: [
        "https://linkedin.com/in/rakeshbajetha",
        "https://youtube.com/@edubrotech",
        "https://github.com/edubrotech",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Estaie Holdings Limited",
      },
      description:
        "Engineering Manager and Technical Lead with 10+ years delivering scalable SaaS and digital platforms across E-Commerce, Cybersecurity, PropTech, and Hospitality domains.",
    },
    {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": `${siteUrl}/#organization`,
      name: "EduBroTech",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/edubrotech.jpg`,
        caption: "EduBroTech Brand Logo",
      },
      image: `${siteUrl}/images/edubrotech.jpg`,
      founder: {
        "@id": `${siteUrl}/#person`,
      },
      description:
        "Architecture hub and engineering education platform led by Rakesh Singh Bajetha, specializing in microservices, event-driven streaming, and Agentic AI.",
      sameAs: [
        "https://linkedin.com/in/rakeshbajetha",
        "https://youtube.com/@edubrotech",
        "https://github.com/edubrotech",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "ritesh_rjit@yahoo.com",
        telephone: "+91-8860371171",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Rakesh Singh Bajetha • EduBroTech",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="bg-brand-slate-900 text-brand-cream-light font-sans antialiased selection:bg-brand-terracotta/40 selection:text-white min-h-screen flex flex-col">
        {/* Accessible skip link for keyboard & screen reader crawlability */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-terracotta focus:text-white focus:rounded-lg focus:shadow-terracotta-glow focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Ambient Brand Lighting & Background Mesh */}
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] brand-radial-glow opacity-90" />
          <div className="absolute inset-0 brand-grid-bg opacity-35" />
        </div>

        {/* Global Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main id="main-content" tabIndex={-1} className="relative z-10 flex-grow pt-20 outline-none">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
