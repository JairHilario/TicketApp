import { useState, useEffect } from "react";
import { 
  HomeIcon, 
  BuildingOfficeIcon, 
  MapIcon, 
  InformationCircleIcon, 
  PhoneIcon, 
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon 
} from "@heroicons/react/24/outline";

export default function Header() {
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
    { name: "Home", href: "#home", icon: HomeIcon },
    { name: "Hotels", href: "#hotels", icon: BuildingOfficeIcon },
    { name: "Destinations", href: "#destinations", icon: MapIcon },
    { name: "About", href: "#about", icon: InformationCircleIcon },
    { name: "Contact", href: "#contact", icon: PhoneIcon },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        isScrolled 
          ? "bg-slate-900/90 backdrop-blur-md shadow-2xl py-3 border-b border-white/10" 
          : "bg-slate-900/40 backdrop-blur-sm py-5 border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            W
          </div>
          <h1 className="text-xl font-black tracking-tighter text-white">
            WebPlatform<span className="text-blue-400 italic text-sm ml-1">Tickets</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="flex items-center gap-1.5 text-sm font-bold text-slate-200 hover:text-blue-400 transition-all"
                >
                  <link.icon className="h-4 w-4 text-blue-500" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3 border-l pl-8 border-white/10">
            <a href="#login" className="text-sm font-bold text-slate-200 hover:text-white transition-colors flex items-center gap-1">
              <UserCircleIcon className="h-5 w-5 text-slate-400" />
              Login
            </a>
            <a 
              href="#signup" 
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all transform active:scale-95"
            >
              Sign Up
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <XMarkIcon className="h-8 w-8" /> : <Bars3Icon className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu Drawer (Fundo de Vidro Escuro) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-xl border-t border-white/10 p-6 space-y-4 shadow-2xl animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-4 text-lg font-bold text-slate-200 p-4 hover:bg-white/5 rounded-2xl transition-colors"
            >
              <link.icon className="h-6 w-6 text-blue-400" />
              {link.name}
            </a>
          ))}
          <div className="pt-4 grid grid-cols-2 gap-4">
            <button className="py-4 font-bold text-slate-200 bg-white/5 rounded-2xl border border-white/10">Login</button>
            <button className="py-4 font-bold text-white bg-blue-600 rounded-2xl">Sign Up</button>
          </div>
        </div>
      )}
    </header>
  );
}