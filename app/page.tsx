import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center space-y-6">

      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Welcome Neli Arabi</h1>
      
      <p className="text-apple-gray max-w-2xl mx-auto">
        OKECHUKWU AGWU's Test
      </p>

      <div className="flex justify-center">
        <Link
          href="/products"
          className="inline-flex items-center rounded-full bg-apple-blue text-white px-5 py-2.5 text-sm font-medium shadow-subtle hover:opacity-95"
        >
          View Neli Arabi's Products
        </Link>
      </div>

    </div>
  );
}