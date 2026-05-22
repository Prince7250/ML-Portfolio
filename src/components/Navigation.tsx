import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { cn } from '@/lib/utils.ts';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8",
      scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center" : "bg-transparent h-20 flex items-center"
    )}>
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded flex items-center justify-center font-bold text-black text-xs">PA</div>
          <span className="text-sm font-bold tracking-tighter uppercase hidden sm:block">Prince Agrawal</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[11px] font-medium text-white/50 hover:text-brand-primary transition-colors tracking-widest uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#"
            className="px-4 py-1.5 border border-brand-primary/30 bg-brand-primary/10 rounded-full text-[11px] uppercase tracking-widest text-brand-primary hover:bg-brand-primary hover:text-white transition-all shadow-lg shadow-brand-primary/10"
          >
            Resume.PDF
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="md:hidden absolute top-full left-4 right-4 bg-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl mt-2 overflow-hidden z-50 p-6 flex flex-col gap-4"
          >
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold text-white hover:text-brand-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#"
              className="mt-2 w-full py-3 bg-brand-primary text-white rounded-lg text-center font-bold text-sm"
            >
              Resume.PDF
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="h-16 px-8 flex items-center justify-between border-t border-white/5 text-[10px] text-white/30 tracking-[0.2em] uppercase font-mono">
      <div className="hidden sm:block">Designed & Developed by Prince Agrawal</div>
      <div className="flex gap-8 italic mx-auto sm:mx-0">
        <span className="flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-brand-secondary animate-pulse" />
          System Stable
        </span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
