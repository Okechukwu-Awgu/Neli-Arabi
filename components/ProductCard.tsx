import Link from "next/link";
import type { Product } from "../types/Product";
import { PriceTag } from "./PriceTag";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="block group">

      <div className="card overflow-hidden">
        <div className="relative [aspect-ratio:3/2]">
          <img
            src={product.image}
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.01] transition-transform"
          />
        </div>
        
        <div className="p-4 space-y-3">
          <h3 className="text-lg font-semibold tracking-tight group-hover:text-apple-blue">{product.title}</h3>
          <div className="flex items-center justify-between">
            <span className="badge">{product.location}</span>
            <PriceTag price={product.price} />
          </div>
        </div>
      </div>

    </Link>
  );
}