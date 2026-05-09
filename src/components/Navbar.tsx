import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Accueil", href: "#hero" },
  { name: "Produit", href: "#product" },
  { name: "Guide", href: "#guide" },
  { name: "Projet", href: "#project" },
  { name: "Commander", href: "#order" },
  { name: "Commentaires", href: "#comments" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#0A0E17]/95 backdrop-blur-xl border-b border-[#2A3750]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#FF2D55]/10 border border-[#FF2D55]/30 flex items-center justify-center shadow-lg shadow-[#FF2D55]/10 group-hover:shadow-[#FF2D55]/25 transition-all">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#FF2D55]">
              <path d="M12 2C8 6 6 9 6 12a6 6 0 0012 0c0-3-2-6-6-10zm0 16a4 4 0 01-4-4c0-2 1-4 4-7 3 3 4 5 4 7a4 4 0 01-4 4z"/>
            </svg>
          </div>
          <div>
            <span className="font-display font-bold text-[15px] tracking-wider text-[#E8EDF5]">
              SMOKE<span className="text-[#FF2D55]">GUARD</span>
            </span>
            <div className="text-[9px] text-[#8B9AB0] tracking-widest -mt-0.5">Smart Fire Detection</div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-2 text-[13px] font-medium text-[#8B9AB0] hover:text-[#E8EDF5] transition-colors rounded-lg hover:bg-[#1A2235]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="https://drive.google.com/file/d/1ZfL-5jKRic679Le76CTQo_zV_vzPVNKn/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 h-[36px] sm:h-[42px] text-[12px] sm:text-[13px] font-semibold tracking-wide rounded-lg border border-primary/30 text-[#E8EDF5] bg-primary/5 hover:bg-primary/15 transition-all"
          >
            <Download className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">Télécharger l'APK</span>
            <span className="sm:hidden">APK</span>
          </a>
          <a
            href="#order"
            className="flex items-center justify-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 h-[36px] sm:h-[42px] text-[12px] sm:text-[13px] font-bold tracking-wide rounded-lg bg-[#00D26A] text-black hover:bg-[#00b85e] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_rgba(0,210,106,0.35)] transition-all"
          >
            Commander
          </a>
          <button
            className="md:hidden p-2 text-[#8B9AB0] hover:text-[#E8EDF5]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-[#0A0E17]/98 border-b border-[#2A3750] px-6 py-4 flex flex-col gap-2 md:hidden backdrop-blur-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[#8B9AB0] hover:text-[#E8EDF5] font-medium text-sm border-b border-[#2A3750]/50 last:border-none transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://drive.google.com/file/d/1ZfL-5jKRic679Le76CTQo_zV_vzPVNKn/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 py-3 flex items-center justify-center gap-2 rounded-xl border border-primary/30 text-[#E8EDF5] bg-primary/5 hover:bg-primary/15 font-semibold text-sm transition-all"
            >
              <Download className="w-4 h-4 text-primary" />
              Télécharger l'APK
            </a>
            <a
              href="#order"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary-app mt-2 py-3 text-center"
            >
              Commander
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
