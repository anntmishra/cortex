'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CortexLogo from './CortexLogo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-xl shadow-lg border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="group">
            <CortexLogo size={32} animated={true} />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm">
              How It Works
            </Link>
            <Link href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-400 hover:text-white transition-colors text-sm">
              Login
            </Link>
            <Link href="/signup" className="px-5 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-200">
              Get Started
            </Link>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors">
            {isMobileMenuOpen ? <X className="w-6 h-6 text-gray-300" /> : <Menu className="w-6 h-6 text-gray-300" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
              <div className="py-4 space-y-4">
                <Link href="#features" className="block text-gray-400 hover:text-white transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
                <Link href="#how-it-works" className="block text-gray-400 hover:text-white transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>How It Works</Link>
                <Link href="#pricing" className="block text-gray-400 hover:text-white transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
                <Link href="/login" className="block text-gray-400 hover:text-white transition-colors text-sm" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                <Link href="/signup" className="block w-full text-center px-5 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-gray-100 transition-all duration-200" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
