"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 fixed w-full top-0 z-10 shadow-lg">
      <div className="container mx-auto flex justify-center items-center">
        <Link href="/" className="text-white text-3xl font-bold font-sans tracking-wider">
          Scientific Calculator
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
