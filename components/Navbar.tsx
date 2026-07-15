"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, ShoppingBag, Menu } from "lucide-react";
import Container from "./Container";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import { NAV_LINKS, SITE_NAME } from "@/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream/75 py-3 shadow-[0_8px_30px_-10px_rgba(78,34,15,0.15)] backdrop-blur-xl" : "py-6"
        }`}
      >
        <Container className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-serif-display text-xl font-semibold tracking-wide text-espresso-950">
              {SITE_NAME}
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm tracking-wide text-espresso-800/80 transition-colors hover:text-espresso-950"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-espresso-800/80 transition-colors hover:bg-espresso-800/10 hover:text-caramel sm:flex"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              aria-label="Cart"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-espresso-800/80 transition-colors hover:bg-espresso-800/10 hover:text-caramel sm:flex"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-espresso-800/80 transition-colors hover:bg-espresso-800/10 hover:text-caramel lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: scrolled ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="h-px w-full origin-left bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        />
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
