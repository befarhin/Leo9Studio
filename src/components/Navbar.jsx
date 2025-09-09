import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-auto cursor-pointer"
            />
          </a>
          <span className="font-display text-2xl font-bold text-blue-600">
            Leo9Studio
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium text-gray-800 font-body">
          <a href="#services" className="hover:text-blue-300 transition">
            Services
          </a>
          <a href="#about" className="hover:text-blue-300 transition">
            About
          </a>
          <a href="#contact" className="hover:text-blue-300 transition">
            Contact
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center group"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {/* Top bar */}
          <motion.span
            initial={false}
            animate={
              isOpen
                ? { rotate: 45, top: "50%" }
                : { rotate: 0, top: "35%" }
            }
            transition={{ duration: 0.3 }}
            className={`absolute block w-6 h-0.5 rounded 
              ${scrolled ? "bg-gray-800" : "bg-white"} 
              group-hover:bg-blue-400`}
            style={{ left: "50%", transform: "translateX(-50%)" }}
          />
          {/* Middle bar */}
          <motion.span
            initial={false}
            animate={
              isOpen ? { opacity: 0 } : { opacity: 1 }
            }
            transition={{ duration: 0.3 }}
            className={`absolute block w-6 h-0.5 rounded 
              ${scrolled ? "bg-gray-800" : "bg-white"} 
              group-hover:bg-blue-400`}
            style={{ top: "50%" , left: "50%", transform: "translateX(-50%, -50%)" }}
          />
          {/* Bottom bar */}
          <motion.span
            initial={false}
            animate={
              isOpen
                ? { rotate: -45, top: "50%" }
                : { rotate: 0, top: "65%" }
            }
            transition={{ duration: 0.3 }}
            className={`absolute block w-6 h-0.5 rounded 
              ${scrolled ? "bg-gray-800" : "bg-white"} 
              group-hover:bg-blue-400`}
            style={{ left: "50%", transform: "translateX(-50%)" }}
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-md absolute top-16 left-0 w-full p-6 space-y-4 font-body"
          >
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="block text-lg px-4 py-2 rounded-md transition duration-300 text-gray-800 
                hover:text-white hover:bg-gradient-to-r hover:from-blue-400 hover:to-black-500"
            >
              Services
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block text-lg px-4 py-2 rounded-md transition duration-300 text-gray-800 
                hover:text-white hover:bg-gradient-to-r hover:from-blue-400 hover:to-black-500"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-lg px-4 py-2 rounded-md transition duration-300 text-gray-800 
                hover:text-white hover:bg-gradient-to-r hover:from-blue-400 hover:to-black-500"
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
