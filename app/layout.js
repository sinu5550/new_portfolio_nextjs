import { Montserrat, Fira_Code, EB_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ParticlesComponent from "./components/Particles";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fira-code",
});

export const metadata = {
  title: "Intisar Ahmed Siyan | Portfolio",
  description: "Full-Stack Software Engineer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} ${ebGaramond.variable} bg-black text-white overflow-x-hidden antialiased`}
      >
        <ScrollProgress />
        <div className="noise-bg" />
        <SmoothScroll>
          <header>
            <Navbar />
          </header>
          <main>{children}</main>
          <footer>
            <Footer />
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
