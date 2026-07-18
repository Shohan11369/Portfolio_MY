import "@/app/globals.css";
import { Inter } from "next/font/google";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Shohan — Full-Stack Developer",
  description:
    "Explore my work, skills and passion for building great web experiences.",
     icons: {
    icon: "/fav-icon.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="relative">
        <SmoothScroll>
          {/* Ambient background orbs */}
          <div className="orb orb-purple" aria-hidden="true" />
          <div className="orb orb-pink" aria-hidden="true" />
          <div className="orb orb-cyan" aria-hidden="true" />

          <div className="relative z-10">
            <NavBar />
            <main>{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
