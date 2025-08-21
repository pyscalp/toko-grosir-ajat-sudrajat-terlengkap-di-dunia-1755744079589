import React from 'react';
import { motion } from 'framer-motion';
import GallerySection from '../components/GallerySection';

/**
 * Gallery page component.
 * @returns {JSX.Element} The Gallery page.
 */
function Gallery() {
  return (
    <div className="bg-light py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Portofolio Produk Kami
        </motion.h1>

        {/* Categories (simple placeholder for UI) */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {['Semua', 'Makanan & Minuman', 'Elektronik', 'Pakaian', 'Perlengkapan Rumah', 'Otomotif'].map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full text-lg font-semibold transition-all duration-300
                ${category === 'Semua' ? 'bg-primary text-white' : 'bg-white text-dark hover:bg-gray-100 border border-gray-300'}`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <GallerySection />
      </div>
    </div>
  );
}

export default Gallery;