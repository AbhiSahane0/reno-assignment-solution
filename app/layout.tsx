import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../styles/globals.css";

import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "School App",
  description: "Mini project with Next.js and Supabase",
};

// Load Poppins via next/font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-poppins", // custom CSS variable
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* inject the CSS variable into <body> */}
      <body className={`${poppins.variable} font-sans bg-white text-black`}>
        <Navbar />
        <main>{children}</main>

        {/* ✅ Toast container */}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
