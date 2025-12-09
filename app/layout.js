import "../app/globals.css";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";


export const metadata = {
  title: "TechStore – High-Tech & Innovation",
  description: "Découvrez les meilleurs produits technologiques au meilleur prix."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
       {/* FOOTER */}
      <Footer />
      </body>
    </html>
  );
}
