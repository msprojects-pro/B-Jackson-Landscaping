import { motion } from "motion/react";
import { Phone, Mail, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-earth-100/95 backdrop-blur-md border-forest-900/10 py-3"
          : "bg-transparent border-white/10 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors ${isScrolled ? "border-forest-900 bg-forest-900" : "border-white bg-transparent group-hover:bg-white"}`}>
              <span className={`font-serif italic text-xl transition-colors ${isScrolled ? "text-white" : "text-white group-hover:text-forest-900"}`}>BJ</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-xl leading-none uppercase tracking-tight ${isScrolled ? "text-forest-900" : "text-white drop-shadow-md"}`}>
                B JACKSON
              </span>
              <span className={`text-[9px] tracking-[0.2em] font-bold leading-none mt-1 uppercase ${isScrolled ? "text-forest-700" : "text-white/90"}`}>
                Landscaping & Maintenance
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.2em] font-bold transition-colors hover:text-gold-500 ${
                  isScrolled ? "text-forest-900" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className={`text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-2.5 rounded-full transition-all ${
                isScrolled 
                  ? "bg-forest-900 text-white hover:bg-forest-800" 
                  : "bg-white text-forest-900 hover:bg-earth-200"
              }`}
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-lg ${isScrolled ? "text-forest-900" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white shadow-xl absolute top-full left-0 right-0 py-6 px-4"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-forest-900 hover:text-forest-700 border-b border-gray-100 pb-2"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <a
                href="tel:07598829360"
                className="flex items-center gap-3 text-forest-800 font-semibold"
              >
                <Phone size={20} />
                <span>07598 829360</span>
              </a>
              <a
                href="mailto:Bjacksonlandscaping@gmail.com"
                className="flex items-center gap-3 text-forest-800 font-semibold"
              >
                <Mail size={20} />
                <span>Bjacksonlandscaping@gmail.com</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
