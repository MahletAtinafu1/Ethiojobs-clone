"use client";

import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="EthioJobs Logo"
            width={140}
            height={40}
            className="object-contain"
            priority
          />
        </Link>
   <div className="flex items-center space-x-6">
          <Link href="/jobs" className="text-black hover:text-[#4BBC88]">
            Find Jobs
          </Link>
          <Link href="/companies" className="text-black hover:text-[#4BBC88]">
            Find Companies
          </Link>
          <Link href="/blog" className="text-black hover:text-[#4BBC88]">
            Blog
          </Link>
          <Link href="/contact" className="text-black hover:text-[#4BBC88]">
            Contact Us
          </Link>

          <Link href="/login" className="text-black hover:text-[#4BBC88]">
            Log In
          </Link>

          <Link
            href="/signup"
            className="bg-[#3b82f6] text-white px-4 py-2 rounded-full hover:bg-[#2563eb] text-sm font-semibold"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
