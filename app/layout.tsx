import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const siteUrl="https://matt-rife-site.matt-rife.workers.dev";

export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{default:"Matt Rife — Stay Golden",template:"%s | Matt Rife — Stay Golden"},
  description:"Explore Matt Rife tour dates, videos, photography, journal updates and the Stay Golden merchandise collection.",
  applicationName:"Matt Rife — Stay Golden",
  openGraph:{type:"website",siteName:"Matt Rife — Stay Golden",title:"Matt Rife — Stay Golden",description:"Find a show, watch the latest clips and explore the Stay Golden collection.",images:[{url:"/media/tour-poster.jpg",width:1280,height:720,alt:"Matt Rife Stay Golden World Tour"}]},
  twitter:{card:"summary_large_image",title:"Matt Rife — Stay Golden",description:"Tour dates, videos, media and the official collection.",images:["/media/tour-poster.jpg"]},
  icons:{icon:"/favicon.svg"},
  manifest:"/manifest.webmanifest"
};

export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="en">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <link rel="preload" href="/site-design.css?v=20261230" as="style"/>
      <link rel="stylesheet" href="/site-design.css?v=20261230"/>
      <meta name="theme-color" content="#f4f2ec"/>
    </head>
    <body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body>
  </html>;
}