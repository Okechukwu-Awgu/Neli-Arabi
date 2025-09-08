import "./globals.css";
import { Header } from "../components/Header";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-apple-text">
        <Header />
        <main className="container-safe py-8 sm:py-12">{children}</main>
      </body>
    </html>
  );
}