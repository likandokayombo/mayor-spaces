import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import type { HeroProps } from '../types/heroTypes';
import hero from '../images/partners/hero.jpg';

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  imageSrc
}) => {
  const imgSource = imageSrc || hero;

  // State to toggle grayscale
  const [grayscale, setGrayscale] = useState(false);

  useEffect(() => {
    // After 1s, turn grayscale ON
    const grayscaleOnTimer = setTimeout(() => {
      setGrayscale(true);
    }, 1000);

    // After 2s (1s after turning ON), turn grayscale OFF
    const grayscaleOffTimer = setTimeout(() => {
      setGrayscale(false);
    }, 2000);

    return () => {
      clearTimeout(grayscaleOnTimer);
      clearTimeout(grayscaleOffTimer);
    };
  }, []);

  const imageVariants: Variants = {
    hidden: { opacity: 0, y: -100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 60, damping: 12, delay: 0.3 }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col items-center">

        {/* Animated Hero Image */}
        <motion.div
          className="mb-8 overflow-hidden shadow-2xl w-full max-w-4xl"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.img
            src={imgSource}
            alt="Featured Content"
            className="w-full h-auto object-cover"
            animate={{
              filter: grayscale ? "grayscale(100%)" : "grayscale(0%)",
            }}
            transition={{
              duration: 1,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Animated Text Block */}
        <motion.div
          className="text-center max-w-3xl"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h1>
          <h3 className="text-xl md:text-2xl text-gray-600 font-light mb-6">
            {subtitle}
          </h3>

          <h1 className="text-3xl font-semibold text-blue-500 mb-2">
            The Engaging Driven Space
          </h1>
          <h3 className="text-xl font-medium text-blue-900">
            A fully respectable online space hosted on Twitter where everyone is heard.
          </h3>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
