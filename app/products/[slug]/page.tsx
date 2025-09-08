import { notFound } from "next/navigation";
import products from "../../../data/products.json";
import type { Product } from "../../../types/Product";
import Link from "next/link";
import { PriceTag } from "../../../components/PriceTag";

export function generateStaticParams() {
  const list = products as Product[];
  return list.map((p) => ({ slug: p.slug }));
}

export default function ProductDetail({ params }: { params: { slug: string } }) {

  const list = products as Product[];
  const item = list.find((p) => p.slug === params.slug);
  if (!item) return notFound();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      
      <div className="card overflow-hidden">
        <div className="relative [aspect-ratio:3/2]">
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{item.title}</h1>
          <div className="flex items-center gap-3 text-sm">
            <span className="badge">{item.location}</span>
            <PriceTag price={item.price} />
          </div>
        </div>

        <p className="text-apple-gray max-w-prose">
          This is a simple detail page to demonstrate routing and layout. Styling aims for a clean, Apple-like aesthetic with generous whitespace and subtle depth.
        </p>

        <div>
          <Link href="/products" className="text-apple-blue hover:underline">← Back to products</Link>
        </div>

      </div>
    </div>
  );
}