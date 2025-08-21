import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * HeroSection component for the main landing page.
 * @returns {JSX.Element} The hero section.
 */
function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const headlineText = "Solusi Grosir Terlengkap untuk Kebutuhan Bisnis Anda";

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: 'url(/images/hero-bg.svg)' }}
    >
      <div className="absolute inset-0 bg-dark bg-opacity-70"></div> {/* Overlay for text readability */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {headlineText.split(" ").map((word, index) => (
            <motion.span
              key={index}
              className="inline-block mr-2"
              variants={itemVariants}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-light mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: 'easeOut' }}
        >
          Kami menyediakan berbagai produk grosir berkualitas tinggi dari seluruh dunia, memastikan pasokan terbaik untuk usaha Anda.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8, ease: 'easeOut' }}
        >
          <Link to="/contact">
            <Button variant="accent" className="text-lg px-8 py-4">
              Hubungi Kami Sekarang
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;