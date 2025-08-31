// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", icon: <Home size={20} /> },
    { href: "/addSchool", label: "Add School", icon: <PlusCircle size={20} /> },
    {
      href: "/showSchools",
      label: "Show Schools",
      icon: <BookOpen size={20} />,
    },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wide hover:text-yellow-300 transition"
        >
          🎓 SchoolApp
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          {links.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-1 rounded-md font-medium transition ${
                  isActive
                    ? "bg-yellow-400 text-black shadow-md"
                    : "hover:text-yellow-300"
                }`}
              >
                {icon}
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center p-2 rounded hover:bg-indigo-700 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-indigo-700 px-6 py-3 flex flex-col gap-4 shadow-inner">
          {links.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition ${
                  isActive
                    ? "bg-yellow-400 text-black shadow-md"
                    : "hover:text-yellow-300"
                }`}
                onClick={() => setIsOpen(false)} // close menu after clicking
              >
                {icon}
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
