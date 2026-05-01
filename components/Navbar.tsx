import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-4 md:py-6 px-6 md:px-12 relative z-10 text-white w-full max-w-screen-2xl mx-auto shrink-0">
      {/* Logo */}
      <div className="text-xl md:text-2xl font-bold tracking-wider">
        RESTAURANT
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-12 text-sm">
        <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
        <Link href="/about" className="hover:text-gray-300 transition-colors">About</Link>
        <Link href="/products" className="hover:text-gray-300 transition-colors">Products</Link>
        <Link href="/contacts" className="hover:text-gray-300 transition-colors">Contacts</Link>
      </div>

      {/* Login Button */}
      <div className="hidden md:block">
        <button className="border border-white rounded-full px-6 md:px-8 py-1.5 text-sm hover:bg-white hover:text-primary transition-colors">
          Login
        </button>
      </div>
    </nav>
  );
}
