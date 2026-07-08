import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { AppWrapper } from "@/components/app-wrapper";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cheezup Bite Tasty | Premium Restaurant & Fast Food",
  description: "Experience premium fast food at Cheezup Bite Tasty. Order delicious pizzas, burgers, broast, and more. Fast delivery, best prices, unbeatable taste!",
  keywords: ["restaurant", "fast food", "pizza", "burger", "broast", "delivery", "cheezup"],
  openGraph: {
    title: "Cheezup Bite Tasty | Premium Restaurant",
    description: "Premium fast food delivered to your doorstep",
    type: "website",
    locale: "en_US",
    siteName: "Cheezup Bite Tasty",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheezup Bite Tasty",
    description: "Premium fast food delivered to your doorstep",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="bg-white text-secondary antialiased">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
