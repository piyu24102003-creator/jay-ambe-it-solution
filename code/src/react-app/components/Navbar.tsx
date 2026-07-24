import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src="https://019f76f4-b71f-70b4-b15c-f8a8e2a525a3.mochausercontent.com/1.png"
              alt="Jay Ambe IT Solution"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-medium text-sm transition-colors hover:text-orange ${
                  isScrolled ? "text-navy" : "text-white"
                } ${location.pathname === link.path ? "text-orange" : ""}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+918140053926"
              className="flex items-center gap-2 text-sm font-medium text-orange hover:text-orange-dark transition-colors"
            >
              <Phone className="w-4 h-4" />
              +91 81400 53926
            </a>
            <Link
              to="/contact"
              className="bg-gradient-to-r from-orange to-orange-dark text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-orange/30 hover:shadow-orange/50 hover:scale-105 transition-all"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-navy hover:bg-navy/10" : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col p-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-orange/10 text-orange"
                  : "text-navy hover:bg-grey-light"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-grey">
            <a
              href="tel:+918140053926"
              className="flex items-center gap-2 py-3 px-4 text-navy font-medium"
            >
              <Phone className="w-5 h-5 text-orange" />
              +91 81400 53926
            </a>
            <Link
              to="/contact"
              className="block mt-2 bg-gradient-to-r from-orange to-orange-dark text-white text-center py-3 rounded-full font-semibold"
            >
              Get Free Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
