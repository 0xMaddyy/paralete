import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "International Paralegal Recruitment & AI Training | Paralete.com",
  description: "Highly vetted, AI-certified paralegals. Global placements, AI legal training, and multilingual talent connecting law firms with AI trained paralegals.",
  keywords: "paralegal recruitment, AI legal training, international law firms, legal talent, paralegal jobs",
  authors: [{ name: "Paralete International" }],
  openGraph: {
    title: "International Paralegal Recruitment & AI Training | Paralete.com",
    description: "Highly vetted, AI-certified paralegals. Global placements, AI legal training, and multilingual talent connecting law firms with AI trained paralegals.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          className="toast-container"
        />
      </body>
    </html>
  );
}
