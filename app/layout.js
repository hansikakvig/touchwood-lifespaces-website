import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import Motion from "@/components/Motion";
import Preloader from "@/components/Preloader";

export const metadata = {
  title: {
    default: "Touchwood Lifespaces | NA Plots & Resort Villas in Igatpuri, Nashik",
    template: "%s | Touchwood Lifespaces",
  },
  description:
    "Title-clear NA plots, resort plots and nature-inspired villas in Igatpuri and Nashik, near Mumbai. Peaceful living with healthy returns.",
  icons: { icon: "/images/favicon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Enables scroll animations only when JavaScript runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealObserver />
        <Motion />
      </body>
    </html>
  );
}
