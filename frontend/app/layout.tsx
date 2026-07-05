import "../styles/globals.css";
import type { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "AMIT CSC & TRAVEL — Digital Services Portal",
  description: "Professional CSC & Travel services portal — PAN, Passport, GST, Travel bookings, Templates, Online tools and more."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-text antialiased">
        <Header />
        <main className="min-h-[70vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
