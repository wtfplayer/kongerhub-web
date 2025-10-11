import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Socials", path: "/socials" },
    { name: "Reviews", path: "/reviews" },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 p-3 rounded-xl bg-card/80 border border-white/20 hover:bg-card hover:border-white/40 transition-all duration-300 backdrop-blur-md shadow-lg"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-foreground" />
        ) : (
          <Menu className="h-6 w-6 text-foreground" />
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-card/95 border-r border-white/20 z-40 transform transition-transform duration-300 backdrop-blur-xl shadow-2xl ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col pt-24 px-8 space-y-3">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-foreground">Menu</h2>
          </div>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-foreground hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
