import "./globals.css";
import { Lexend } from "next/font/google";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";


const lexend = Lexend({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});

export const metadata = {
  title: "COMBO EDUCAÇÃO INCLISUVA",
  description: "Master Inclusive Education with practical resources",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className={`${lexend.className} bg-background-light dark:bg-background-dark transition-colors`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
