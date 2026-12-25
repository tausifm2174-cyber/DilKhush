import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { BRAND_NAME, TAGLINE } from "@/lib/brand";
import "./globals.css";

const hand=Caveat({variable:"--hand",subsets:["latin"],weight:"600"});
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${BRAND_NAME} - ${TAGLINE}`,
  description:
    "Create personalised, interactive surprise cards and share them with someone special through a private link.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hand.variable} ${fraunces.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="bg-blush text-plum font-sans min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

