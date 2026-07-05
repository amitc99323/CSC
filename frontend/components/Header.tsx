"use client";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";

export default function Header() {
  const [query, setQuery] = useState("");
  return (
    <header className="site-header w-full shadow-sm">
      <div className="topbar bg-[var(--color-primary)] text-white py-1 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>Call: +91-XXXXXXXXXX &nbsp; | &nbsp; Mon - Sat: 9:30 - 18:00</div>
          <div>
            <a href="#" className="mr-4">हिन्दी</a>
            <a href="#" className="mr-2">English</a>
          </div>
        </div>
      </div>

      <div className="py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center">
              <div className="w-10 h-10 rounded-md bg-[var(--color-primary)] flex items-center justify-center text-white font-bold">AM</div>
              <div className="ml-3">
                <div className="text-lg font-semibold">AMIT CSC & TRAVEL</div>
                <div className="text-sm text-slate-600">Digital Services Portal</div>
              </div>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center space-x-6">
            <Link href="/" className="text-sm hover:text-[var(--color-primary)]">Home</Link>
            <Link href="/services" className="text-sm hover:text-[var(--color-primary)]">Services</Link>
            <Link href="/travel" className="text-sm hover:text-[var(--color-primary)]">Travel</Link>
            <Link href="/templates" className="text-sm hover:text-[var(--color-primary)]">Templates</Link>
            <Link href="/tools" className="text-sm hover:text-[var(--color-primary)]">Tools</Link>
            <Link href="/blog" className="text-sm hover:text-[var(--color-primary)]">Blog</Link>
            <Link href="/support" className="text-sm hover:text-[var(--color-primary)]">Support</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-white rounded-full shadow-sm px-3 py-1">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, templates, tools..."
                className="ml-2 outline-none text-sm w-[260px]"
                aria-label="Search"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Link href="/login" className="px-4 py-2 text-sm border rounded-md">Login</Link>
              <Link href="/register" className="px-4 py-2 text-sm bg-[var(--color-primary)] text-white rounded-md">Register</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
