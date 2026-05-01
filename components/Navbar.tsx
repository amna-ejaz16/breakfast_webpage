"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between py-4 md:py-6 px-6 md:px-12 relative z-50 text-white w-full max-w-screen-2xl mx-auto shrink-0">
      {/* Logo */}
      <div className="text-xl md:text-2xl font-bold tracking-wider">
        RESTAURANT
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-12 text-sm">
        <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
        <Link href="/about" className="hover:text-gray-300 transition-colors">About</Link>
        <Link href="/products" className="hover:text-gray-300 transition-colors">Products</Link>
        <Link href="/contacts" className="hover:text-gray-300 transition-colors">Contacts</Link>
      </div>

      {/* Desktop Login Button */}
      <div className="hidden md:block">
        <button className="border border-white rounded-full px-6 md:px-8 py-1.5 text-sm hover:bg-white hover:text-primary transition-colors">
          Login
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/90 backdrop-blur-md md:hidden flex flex-col items-center py-8 gap-6 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors text-lg">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors text-lg">About</Link>
          <Link href="/products" onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors text-lg">Products</Link>
          <Link href="/contacts" onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors text-lg">Contacts</Link>
          <button className="border border-white rounded-full px-10 py-2.5 text-lg hover:bg-white hover:text-primary transition-colors mt-2">
            Login
          </button>
        </div>
      )}
    </nav>
  );
}
