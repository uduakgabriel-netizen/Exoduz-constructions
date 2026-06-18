"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight, LogOut, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { isAuthenticated, logout, getUser } from "@/lib/auth";
import Logo from "@/components/ui/Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check auth on mount
    setIsAuth(isAuthenticated());
    setUser(getUser());

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsOpen(false);
    // Re-check auth on navigation
    setIsAuth(isAuthenticated());
    setUser(getUser());
  }, [pathname]);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 backdrop-blur-md border-b border-white/10",
        scrolled || isOpen
          ? "bg-primary/95 py-3 shadow-lg"
          : "bg-primary/70 py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <Logo className="w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-300 hover:text-accent",
                  pathname === link.href
                    ? "text-accent"
                    : "text-white/90"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuth ? (
              <div className="flex items-center space-x-4 border-l border-white/20 pl-8 ml-4">
                <Link
                  href="/portal/dashboard"
                  className="flex items-center space-x-2 text-sm font-bold text-white hover:text-accent transition-colors"
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-sm font-bold text-red-400 hover:text-red-300 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                href="/portal/login"
                className="px-6 py-2 rounded-full text-sm font-bold bg-accent text-white hover:bg-accent-hover transition-all duration-300 shadow-lg"
              >
                Client Portal
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden bg-primary/95 backdrop-blur-xl flex flex-col pt-10 px-8"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-xl font-bold flex justify-between items-center border-b border-white/10 pb-4",
                    pathname === link.href ? "text-accent" : "text-white"
                  )}
                >
                  {link.name}
                  <ChevronRight size={20} className="text-accent" />
                </Link>
              ))}
              
              {isAuth ? (
                <>
                  <Link
                    href="/portal/dashboard"
                    className="text-xl font-bold flex justify-between items-center border-b border-white/10 pb-4 text-white"
                  >
                    Dashboard
                    <LayoutDashboard size={20} className="text-accent" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-xl font-bold flex justify-between items-center border-b border-white/10 pb-4 text-red-400"
                  >
                    Logout
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <Link
                  href="/portal/login"
                  className="mt-4 bg-accent text-white py-4 rounded-xl text-center text-xl font-bold shadow-lg"
                >
                  Client Portal
                </Link>
              )}
            </div>
            
            <div className="mt-auto mb-20 pt-8 text-white/40 text-sm">
              <p>© 2026 EXODUZ CIVIL CONSTRUCTION NG.LTD.</p>
              <p>Building Nigeria's Future.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
