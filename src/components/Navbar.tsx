
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import type { NavItemProps, MobileLink } from '../types/navTypes';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const overlayVariants: Variants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 300,
        when: 'beforeChildren',
      },
    },
    exit: {
      x: '100%',
      transition: {
        duration: 0.4,
        ease: 'easeInOut',
        when: 'afterChildren',
      },
    },
  };

  const linkContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
  };

  const linkVariants: Variants = {
    hidden: {
      opacity: 0,
      x: 50,
      rotate: 10,
      scale: 0.8,
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 15,
        mass: 0.5 + i * 0.1,
        delay: i * 0.1,
      },
    }),
    exit: {
      opacity: 0,
      x: 100,
      rotate: -15,
      scale: 0.7,
      transition: { duration: 0.2 },
    },
    hover: {
      scale: 1.1,
      rotate: [0, -2, 2, -1, 0],
      color: '#3d11d8',
      textShadow: '0 0 8px rgba(197, 255, 0, 0.8)',
      transition: {
        rotate: { repeat: Infinity, duration: 1.5, ease: 'linear' },
        scale: { type: 'spring', stiffness: 400 },
        duration: 0.3,
      },
    },
    tap: {
      scale: 0.95,
      rotate: [0, 5, -5, 0],
      color: '#c5ff00',
      transition: {
        duration: 0.5,
        rotate: { duration: 0.6 },
      },
    },
  };

  const mobileLinks: MobileLink[] = [
    { text: 'Home', href: '#' },
    { text: 'Partners', href: '#partners' },
    { text: 'Become a Supporter', href: '#become-a-supporter' },
  ];

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="font-bold text-xl">Mayor Spaces</div>
          </div>

         {/* Desktop Menu */}
            <div className="hidden md:flex absolute left-1/2 top-0 h-16 transform -translate-x-1/2 items-center space-x-6">
        <NavItem href="#" text="Home" />
        <NavItem href="#partners" text="Partners" />
       <NavItem href="#become-a-supporter" text="Become a Supporter" />
        </div>


          {/* Hamburger Menu */}
          <div className="md:hidden flex items-center z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex flex-col justify-center items-center w-10 h-10 rounded-md focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              <motion.span
                className="bg-white h-0.5 w-6 rounded-sm"
                animate={isMenuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="bg-white h-0.5 w-6 rounded-sm my-1"
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.span
                className="bg-white h-0.5 w-6 rounded-sm"
                animate={isMenuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              />
            </button>
          </div>

          <div className="hidden md:block">
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-gray-900 bg-opacity-95 z-40 flex flex-col items-center justify-center md:hidden"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="flex flex-col items-center space-y-8 text-xl"
              variants={linkContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {mobileLinks.map((link, i) => (
                <motion.div
                  key={link.text}
                  custom={i}
                  variants={linkVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-3xl font-bold text-white block px-6 py-3"
                  >
                    {link.text}
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavItem: React.FC<NavItemProps> = ({ href, text, isMobile = false }) => {
  const baseClasses =
    'px-3 py-2 rounded-md font-medium hover:bg-gray-700 transition duration-150';
  const mobileClasses = 'block text-base';
  const desktopClasses = 'text-sm';

  return (
    <a
      href={href}
      className={`${baseClasses} ${isMobile ? mobileClasses : desktopClasses}`}
    >
      {text}
    </a>
  );
};

export default Navbar;

