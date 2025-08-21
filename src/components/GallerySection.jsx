import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

/**
 * GallerySection component to display a grid of images.
 * @returns {JSX.Element} The gallery section.
 */
function GallerySection() {
  const galleryImages = [
    { id: 1, src: '/images/gallery-1.svg', alt: 'Produk Grosir 1' },
    { id: 2, src: '/images/gallery-2.svg', alt: 'Produk Grosir 2' },
    { id: 3, src: '/images/gallery-3.svg', alt: 'Produk Grosir 3' },
    { id: 4, src: '/images/gallery-4.svg', alt: 'Produk Grosir 4' },
    { id: 5, src: '/images/gallery-5.svg', alt: 'Produk Grosir 5' },
    { id: 6, src: '/images/gallery-6.svg', alt: 'Produk Grosir 6' },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-16 bg-light text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl font-bold text-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          Galeri Produk Kami
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy" // Lazy load for performance
              />
              <div className="absolute inset-0 bg-primary bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default GallerySection;