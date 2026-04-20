"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md">
      
      <h1 className="text-xl font-bold">
        SaaS Dashboard
      </h1>

      <div className="flex gap-6">

        <Link href="/">Home</Link>

        <Link href="/features">Features</Link>

        <Link href="/pricing">Pricing</Link>

        <Link href="/blog">Blog</Link>

        <Link href="/contact">Contact</Link>

      </div>

    </nav>
  );
}