import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { Users, Building, Heart, Globe } from 'lucide-react';

/**
 * About page component.
 * @returns {JSX.Element} The About Us page.
 */
function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const teamMembers = [
    { name: 'Ajat Sudrajat', title: 'CEO & Founder', image: '/images/placeholder-user.svg' },
    { name: 'Siti Aminah', title: 'Head of Operations', image: '/images/placeholder-user.svg' },
    { name: 'Budi Santoso', title: 'Logistics Manager', image: '/images/placeholder-user.svg' },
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
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <Card className="p-8">
            <h2 className="text-3xl font-bold text-dark mb-6 text-center">Kisah Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Didirikan oleh Ajat Sudrajat dengan visi untuk menjadi pusat grosir terlengkap di dunia, Toko Grosir Ajat Sudrajat telah berkembang pesat sejak awal berdirinya. Kami memulai dengan komitmen sederhana: menyediakan produk berkualitas tinggi dengan harga yang kompetitif, didukung oleh layanan pelanggan yang luar biasa.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Selama bertahun-tahun, kami telah membangun jaringan pemasok global yang kuat dan sistem logistik yang efisien, memungkinkan kami untuk melayani pelanggan dari berbagai sektor industri di seluruh dunia. Kami bangga menjadi mitra terpercaya bagi ribuan bisnis, membantu mereka tumbuh dan sukses.
            </p>
          </Card>
        </motion.section>

        {/* Values & Mission */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Nilai & Misi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card animated={true} className="text-center p-6">
              <Building size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Integritas</h3>
              <p className="text-gray-600">Kami beroperasi dengan kejujuran dan transparansi, membangun kepercayaan dengan setiap interaksi.</p>
            </Card>
            <Card animated={true} className="text-center p-6">
              <Heart size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Kualitas</h3>
              <p className="text-gray-600">Kami hanya menyediakan produk terbaik yang memenuhi standar kualitas tertinggi.</p>
            </Card>
            <Card animated={true} className="text-center p-6">
              <Globe size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Inovasi</h3>
              <p className="text-gray-600">Kami terus berinovasi untuk meningkatkan layanan dan efisiensi operasional kami.</p>
            </Card>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} animated={true} className="text-center p-6">
                <Users size={64} className="text-primary mx-auto mb-4" /> {/* Using Users icon as placeholder */}
                <h3 className="text-xl font-semibold text-dark mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.title}</p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default About;