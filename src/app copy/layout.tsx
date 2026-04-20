// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import "./globals.css";

export const metadata = {
  title: "Next.js SaaS Dashboard",
  description: "Modern dashboard using Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <Navbar />

        {children}

        <Footer />

      </body>
    </html>
  );
}