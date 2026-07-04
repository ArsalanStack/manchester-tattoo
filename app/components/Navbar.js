"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-foreground/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-12 h-12 relative overflow-hidden rounded-full border-2 border-accent bg-black">
            <Image src="/logo.webp" alt="Manchester Tattoo Academy Logo" fill className="object-cover" />
          </div>
          <span className="font-playfair text-xl md:text-2xl font-bold">Manchester Tattoo Academy</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <Link href="#about" className="hover:text-accent transition-colors">About Us</Link>
          <Link href="#courses" className="hover:text-accent transition-colors">Courses</Link>
          <Link href="#tasterday" className="hover:text-accent transition-colors">Free Taster Day</Link>
          <Link href="/booknow" className="bg-accent text-black px-6 py-2 rounded font-bold hover:bg-accentHover transition-colors shadow-md">Book Now</Link>
          
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-foreground/10 p-4 flex flex-col gap-4 font-medium shadow-lg">
          <Link href="/" onClick={toggleMenu} className="hover:text-accent transition-colors">Home</Link>
          <Link href="#about" onClick={toggleMenu} className="hover:text-accent transition-colors">About Us</Link>
          <Link href="#courses" onClick={toggleMenu} className="hover:text-accent transition-colors">Courses</Link>
          <Link href="#tasterday" onClick={toggleMenu} className="hover:text-accent transition-colors">Free Taster Day</Link>
          <Link href="/booknow" onClick={toggleMenu} className="bg-accent text-white text-center py-3 rounded font-bold hover:bg-accentHover transition-colors mt-2">Book Now</Link>
        </div>
      )}
    </header>
  );
}
