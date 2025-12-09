import { produits } from "../../src/data/produits";
import ProduitList from "../../src/components/ProduitList";

export default function ProduitsPage() {
  return (
    <section className="container px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Produits</h1>
      <ProduitList produits={produits} />
    </section>
  );
}
