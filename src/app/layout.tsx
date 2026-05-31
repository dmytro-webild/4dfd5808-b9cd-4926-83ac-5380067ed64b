import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'AMR - Luxury Lifestyle & Influence',
  description: 'Explore the world of Amr: a journey of passion, luxury, and ambition. Discover curated content, exclusive picks, and inspiring stories from a leading lifestyle influencer.',
  keywords: ["Amr, luxury, lifestyle, influencer, cars, personal brand, entrepreneur, inspiration, premium, experiences"],
  openGraph: {
    "title": "AMR - Luxury Lifestyle & Influence",
    "description": "Explore the world of Amr: a journey of passion, luxury, and ambition.",
    "url": "https://www.amr.com",
    "siteName": "AMR",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762507-4o7n4qaw.jpg",
        "alt": "Amr leaning on a luxury sports car"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AMR - Luxury Lifestyle & Influence",
    "description": "Explore the world of Amr: a journey of passion, luxury, and ambition.",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762507-4o7n4qaw.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
