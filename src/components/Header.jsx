import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Trophy, Phone, Rss } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', type: 'link' },
    { name: 'Sports', href: '/#sports', type: 'anchor' },
    { name: 'Casino', href: '/#casino', type: 'anchor' },
    { name: 'Promotions', href: '/#promotions', type: 'anchor' },
    { name: 'Blog', href: '/blog', type: 'link' },
  ];

  const renderNavLink = (link) => {
    const commonClasses = "text-white/90 hover:text-[#ebcf74] transition-colors font-medium";
    const mobileClasses = "text-2xl";

    if (link.type === 'link') {
      return (
        <Link
          to={link.href}
          className={commonClasses}
          onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
        >
          {link.name}
        </Link>
      );
    }
    
    if (location.pathname !== '/') {
         return (
             <Link
                to={link.href}
                className={commonClasses}
                onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
             >
                 {link.name}
             </Link>
         );
    }

    return (
      <a
        href={link.href.substring(1)}
        className={commonClasses}
        onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
      >
        {link.name}
      </a>
    );
  };
  
   const renderMobileNavLink = (link) => {
    const commonClasses = "text-2xl text-white/90 hover:text-[#ebcf74] transition-colors font-medium";

    if (link.type === 'link') {
      return (
        <Link to={link.href} className={commonClasses} onClick={() => setIsMobileMenuOpen(false)}>
          {link.name}
        </Link>
      );
    }
    if (location.pathname !== '/') {
         return (
            <Link to={link.href} className={commonClasses} onClick={() => setIsMobileMenuOpen(false)}>
                {link.name}
            </Link>
         );
    }
    return (
      <a href={link.href.substring(1)} className={commonClasses} onClick={() => setIsMobileMenuOpen(false)}>
        {link.name}
      </a>
    );
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-effect shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2"
              >
                <Trophy className="w-8 h-8 text-[#ebcf74]" />
                <span className="text-2xl font-bold gradient-text">Laser247IPL</span>
              </motion.div>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div key={link.name}>{renderNavLink(link)}</div>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button
                onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
                className="btn-secondary text-slate-900 font-semibold px-6"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          className="fixed inset-0 z-40 md:hidden glass-effect"
        >
          <nav className="flex flex-col items-center justify-center h-full space-y-8">
            {navLinks.map((link) => (
              <div key={link.name}>{renderMobileNavLink(link)}</div>
            ))}
            <Button
              onClick={() => {
                window.open('https://wa.link/lesar247shivaji', '_blank');
                setIsMobileMenuOpen(false);
              }}
              className="btn-secondary text-slate-900 font-semibold px-8 py-6 text-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
          </nav>
        </motion.div>
      )}
    </>
  );
};

export default Header;