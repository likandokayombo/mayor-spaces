import { motion, type Variants } from 'framer-motion';
import mayor from '../images/partners/mayor.jpg'; 

const BecomeASupporter = () => {
  // Shake variant for image
  const imageVariant: Variants = {
    hidden: { opacity: 0, x: -20, rotate: -3 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 8,
        duration: 0.8,
        delay: 0.1,
      },
    },
  };

  // Shake variant for text with slight delay
  const textVariant: Variants = {
    hidden: { opacity: 0, x: -20, rotate: -3 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 8,
        duration: 0.8,
        delay: 0.4,
      },
    },
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-center">
      {/* Animated Image */}
      <motion.img
        src={mayor}
        alt="Descriptive Alt Text"
        className="w-full max-w-md mx-auto rounded-xl shadow-lg mb-8"
        variants={imageVariant}
        initial="hidden"
        animate="visible"
      />

      {/* Animated Paragraph */}
      <motion.h3
        className="text-lg text-gray-700 mb-6"
        variants={textVariant}
        initial="hidden"
        animate="visible"
      >
        As Mayor Spaces, it's amazing how we have managed to accommodate so many people faster, leaving no one behind.
      </motion.h3>
    </section>
  );
};

export default BecomeASupporter;
