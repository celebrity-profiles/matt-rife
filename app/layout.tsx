import type {Metadata} from "next";
import type {ReactNode} from "react";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";
import "./globals.css";

const base="https://matt-rife-site.matt-rife.workers.dev";
export const metadata:Metadata={
 metadataBase:new URL(base),
 title:{default:"Matt Rife — Stay Golden",template:"%s | Matt Rife — Stay Golden"},
 description:"The Stay Golden destination for tour dates, videos, photography, news and merchandise.",
 openGraph:{type:"website",siteName:"Matt Rife — Stay Golden",title:"Matt Rife — Stay Golden",description:"Find a show. Watch the latest. Stay golden.",images:[{url:"/media/tour-poster.jpg"}]},
 twitter:{card:"summary_large_image",title:"Matt Rife — Stay Golden",images:["/media/tour-poster.jpg"]},
 icons:{icon:"/favicon.svg"},manifest:"/manifest.webmanifest"
};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="en">
  <head>
   <meta name="theme-color" content="#171815"/>
   <link rel="preconnect" href="https://fonts.googleapis.com"/>
   <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
   <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/>
   <link rel="preload" href="/site-design.css?v=4" as="style"/>
   <link rel="stylesheet" href="/site-design.css?v=4"/>
  </head>
  <body><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-acid focus:p-3">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body>
 </html>;
}