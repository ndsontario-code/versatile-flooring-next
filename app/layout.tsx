import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: {
    default: "Versatile Flooring — Premium Wood & Vinyl Flooring",
    template: "%s — Versatile Flooring",
  },
  description:
    "Award-winning engineered wood, LVT and laminate floors. Free XL samples next day, price-match promise, reserve & store for free.",
  authors: [{ name: "Versatile Flooring" }],
  openGraph: {
    title: "Versatile Flooring — Premium Wood & Vinyl Flooring",
    description:
      "Award-winning engineered wood, LVT and laminate floors. Free XL samples next day.",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){var d=document,c=d.addEventListener||d.attachEvent;c("keydown",function(e){var k=e.key||e.keyCode;if(k==123||(e.ctrlKey&&(k==85||k==83||k==117))||(e.metaKey&&e.shiftKey&&k==73)){e.preventDefault?e.preventDefault():e.returnValue=!1}});console.log("%c\\u00a9 Versatile Flooring. All content is protected.","font-size:14px;font-weight:bold;color:#202020;background:#f9f2e4;padding:8px 12px;border-left:4px solid #435d41")})();
            `,
          }}
        />
      </body>
    </html>
  );
}
