import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import logo from "figma:asset/a32bd38f14dc9e70a50d93932734a44dbcfd181d.png";

const navItems = [
  { name: "Início", id: "inicio" },
  { name: "Quem Somos", id: "quem-somos" },
  { name: "Como Funciona", id: "como-funciona" },
  { name: "Projetos", id: "projetos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detecta seção ativa pelo scroll
      const sections = navItems.map((item) => document.getElementById(item.id));
      let current = "inicio";
      sections.forEach((section) => {
        if (section) {
          const top = section.getBoundingClientRect().top;
          if (top <= 100) current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md"
          : "bg-black/40 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("inicio")}
            className="flex items-center gap-3 group"
          >
            <motion.img
              src={logo}
              alt="FTT Logo"
              className="h-12 w-12 object-contain"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
            <div className="hidden md:block text-white text-left">
              <div className="font-bold text-lg group-hover:text-[#870000] transition-colors">
                Fábrica de Tecnologias
              </div>
              <div className="text-sm opacity-90">Turing</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative font-medium transition-colors group ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-gray-200 hover:text-white"
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-[#870000] transform origin-left transition-transform duration-200 ${
                    activeSection === item.id
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            className="hidden md:block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button
              onClick={() => scrollTo("participe")}
              className="bg-[#870000] hover:bg-[#5a0000] text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Participe
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left transition-colors py-2 ${
                    activeSection === item.id
                      ? "text-white font-semibold"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={() => scrollTo("participe")}
                className="bg-[#870000] hover:bg-[#5a0000] text-white px-6 py-2 rounded-lg font-semibold transition-colors text-center"
              >
                Participe
              </button>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}
