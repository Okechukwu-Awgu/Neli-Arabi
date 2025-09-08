"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const isActive = (p: string) => pathname === p;

  return (
    <header className="border-b border-black/5 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">

      <div className="container-safe flex items-center justify-between h-14">

        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">Neli Arabi</span>
          <span className="sr-only">Home</span>
        </Link>
        
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-full hover:bg-black/5 ${isActive("/") ? "bg-black/5" : ""}`}
          >
            Home
          </Link>
          <Link
            href="/products"
            className={`px-3 py-1.5 rounded-full hover:bg-black/5 ${isActive("/products") ? "bg-black/5" : ""}`}
          >
            Products
          </Link>
        </nav>
      </div>

    </header>
  );
}