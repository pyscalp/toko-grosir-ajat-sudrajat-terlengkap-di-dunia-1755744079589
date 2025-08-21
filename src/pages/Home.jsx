import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GallerySection from '../components/GallerySection'; // Reusing GallerySection

/**
 * Home page component.
 * @returns {JSX.Element} The Home page.
 */
function Home() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const services = [
    {
      title: 'Distribusi Global',
      description: 'Jaringan logistik kami memastikan produk Anda sampai ke tujuan di seluruh dunia dengan cepat dan aman.',
      iconName: 'Globe',
    },
    {
      title: 'Katalog Produk Luas',
      description: 'Ribuan produk dari berbagai kategori, siap memenuhi setiap kebutuhan bisnis Anda.',
      iconName: 'Package',
    },
    {
      title: 'Harga Grosir Terbaik',
      description: 'Dapatkan penawaran harga paling kompetitif untuk pembelian dalam jumlah besar.',
      iconName: 'Truck',
    },
  ];

  const testimonials = [
    {
      quote: 'Toko Grosir Ajat Sudrajat adalah mitra terbaik kami. Kualitas produk dan layanan mereka tak tertandingi!',
      author: 'Budi Cahyono',
      company: 'PT. Maju Jaya',
    },
    {
      quote: 'Pengiriman selalu tepat waktu dan produknya selalu sesuai ekspektasi. Sangat direkomendasikan!',
      author: 'Dewi Lestari',
      company: 'CV. Sejahtera Abadi',
    },
  ];

  return (
    <div>
      <HeroSection />

      {/* Services Preview Section */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-dark mb-12">Layanan Unggulan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                iconName={service.iconName}
              />
            ))}
          </div>
          <Link to="/services">
            <Button variant="primary" className="mt-12 text-lg">
              Lihat Semua Layanan
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-dark mb-12">Apa Kata Klien Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                company={testimonial.company}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Preview Section */}
      <GallerySection />

      {/* Call to Action Section */}
      <motion.section
        className="py-16 bg-primary text-white text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Siap Memulai Bisnis Anda?</h2>
          <p className="text-xl mb-10">
            Jelajahi katalog lengkap kami atau hubungi tim ahli kami untuk konsultasi gratis.
          </p>
          <Link to="/contact">
            <Button variant="accent" className="text-lg px-8 py-4">
              Dapatkan Penawaran Sekarang
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;