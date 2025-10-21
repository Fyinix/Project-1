import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Rss } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#', type: 'anchor' },
    { name: 'Sports Betting', href: '#sports', type: 'anchor' },
    { name: 'Casino Games', href: '#casino', type: 'anchor' },
    { name: 'Promotions', href: '#promotions', type: 'anchor' },
    { name: 'Blog', href: '/blog', type: 'link' },
  ];

  const support = [
    { name: 'Help Center', href: '#' },
    { name: 'Payment Methods', href: '#' },
    { name: 'Responsible Gaming', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Privacy Policy', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const renderLink = (link) => {
    if (link.type === 'link') {
      return (
        <Link
          to={link.href}
          className="block text-white/70 hover:text-[#ebcf74] transition-colors"
        >
          {link.name}
        </Link>
      );
    }
    return (
      <a
        href={link.href}
        className="block text-white/70 hover:text-[#ebcf74] transition-colors"
      >
        {link.name}
      </a>
    );
  };

  return (
    <footer className="relative bg-gradient-to-b from-slate-950 to-black border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Trophy className="w-8 h-8 text-[#ebcf74]" />
              <span className="text-2xl font-bold gradient-text">Laser247IPL</span>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              India's premier sports betting and casino platform. Experience the thrill of winning with the best odds and secure gaming.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-[#e71322]/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <social.icon className="w-5 h-5 text-white/70 hover:text-white" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-lg font-bold text-white mb-6 block">Quick Links</span>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <div key={index}>{renderLink(link)}</div>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-lg font-bold text-white mb-6 block">Support</span>
            <nav className="space-y-3">
              {support.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-white/70 hover:text-[#ebcf74] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-lg font-bold text-white mb-6 block">Contact Us</span>
            <div className="space-y-4">
              <a 
                href="mailto:support@laser247ipl.com"
                className="flex items-center space-x-3 text-white/70 hover:text-[#ebcf74] transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>support@laser247ipl.com</span>
              </a>
              <a 
                href="https://wa.link/lesar247shivaji"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-white/70 hover:text-[#ebcf74] transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>WhatsApp Support 24/7</span>
              </a>
              <div className="flex items-start space-x-3 text-white/70">
                <MapPin className="w-5 h-5 mt-1" />
                <span>Available across India</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/50 text-sm text-center md:text-left">
              © 2024 Laser247IPL. All rights reserved. Play responsibly. 18+
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
              <a href="#" className="hover:text-[#ebcf74] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#ebcf74] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#ebcf74] transition-colors">Responsible Gaming</a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#e71322] via-[#ebcf74] to-[#e71322]" />
    </footer>
  );
};

export default Footer;