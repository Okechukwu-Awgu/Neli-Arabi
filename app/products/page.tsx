import products from "../../data/products.json";
import { ProductCard } from "../../components/ProductCard";
import type { Product } from "../../types/Product";

export default function ProductsPage() {

  const list = products as Product[];
  
  return (
    <div className="space-y-6">

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Neli Arabi's Products</h1>
        <p className="text-apple-gray">A test list of devices.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />)
        )}
      </div>

    </div>
  );
}