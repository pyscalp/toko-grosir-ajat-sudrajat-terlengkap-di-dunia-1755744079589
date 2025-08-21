import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { CheckCircle, Package, Truck, Globe, CreditCard, Users } from 'lucide-react';

/**
 * Services page component.
 * @returns {JSX.Element} The Services page.
 */
function Services() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const servicesList = [
    {
      title: 'Pengadaan Produk Global',
      description: 'Akses ke jaringan pemasok internasional kami untuk berbagai kategori produk, dari makanan hingga elektronik.',
      iconName: 'Globe',
    },
    {
      title: 'Manajemen Logistik & Pengiriman',
      description: 'Solusi pengiriman end-to-end yang efisien, termasuk bea cukai dan pengiriman door-to-door.',
      iconName: 'Truck',
    },
    {
      title: 'Kustomisasi & Branding',
      description: 'Layanan kustomisasi produk dan branding untuk memenuhi kebutuhan spesifik merek Anda.',
      iconName: 'Package',
    },
    {
      title: 'Konsultasi Bisnis & Pasar',
      description: 'Dukungan ahli untuk analisis pasar, strategi pengadaan, dan optimasi rantai pasok.',
      iconName: 'Users', // Using Users for partnership/consulting
    },
    {
      title: 'Pembayaran Fleksibel',
      description: 'Berbagai opsi pembayaran yang aman dan fleksibel untuk kenyamanan transaksi Anda.',
      iconName: 'CreditCard',
    },
    {
      title: 'Dukungan Pelanggan 24/7',
      description: 'Tim dukungan kami siap membantu Anda kapan saja, memastikan kelancaran operasional bisnis Anda.',
      iconName: 'Mail', // Using Mail for communication/support
    },
  ];

  const featuresList = [
    'Jaminan Kualitas Produk',
    'Harga Grosir Kompetitif',
    'Pengiriman Tepat Waktu',
    'Dukungan Pelanggan Responsif',
    'Pilihan Produk Beragam',
    'Sistem Pemesanan Mudah',
  ];

  return (
    <div className="bg-light py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Layanan Kami
        </motion.h1>

        {/* Service Cards */}
        <motion.section
          className="mb-16"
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
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Solusi Lengkap untuk Bisnis Anda</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                iconName={service.iconName}
              />
            ))}
          </div>
        </motion.section>

        {/* Pricing & Features */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features List */}
            <Card animated={true} className="p-8">
              <h3 className="text-2xl font-bold text-dark mb-6">Fitur Unggulan</h3>
              <ul className="space-y-4">
                {featuresList.map((feature, index) => (
                  <li key={index} className="flex items-center text-lg text-gray-700">
                    <CheckCircle size={24} className="text-secondary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Pricing Info (Simplified) */}
            <Card animated={true} className="p-8 text-center flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-dark mb-6">Penawaran Harga</h3>
                <p className="text-lg text-gray-700 mb-4">
                  Kami menawarkan struktur harga grosir yang fleksibel dan kompetitif, disesuaikan dengan volume pesanan Anda.
                  Dapatkan penawaran terbaik untuk pembelian dalam jumlah besar.
                </p>
                <p className="text-4xl font-bold text-primary mb-6">
                  Harga Terbaik, Kualitas Terjamin
                </p>
              </div>
              <Button variant="primary" className="w-full mt-auto">
                Dapatkan Penawaran Kustom
              </Button>
            </Card>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          className="bg-primary text-white p-12 rounded-lg shadow-lg text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-4xl font-bold mb-6">Siap Mengembangkan Bisnis Anda?</h2>
          <p className="text-xl mb-8">
            Hubungi kami hari ini untuk mendiskusikan kebutuhan grosir Anda dan bagaimana kami dapat membantu.
          </p>
          <Button variant="accent" className="text-lg px-8 py-4">
            Mulai Sekarang
          </Button>
        </motion.section>
      </div>
    </div>
  );
}

export default Services;