export function PriceTag({ price }: { price: number }) {
  const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
  return (
    <span className="inline-flex items-center rounded-full bg-black/80 text-white px-3 py-1 text-xs font-medium shadow-subtle">
      {formatted}
    </span>
  );
}