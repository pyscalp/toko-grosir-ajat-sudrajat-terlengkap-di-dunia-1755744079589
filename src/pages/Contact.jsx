import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * Contact page component.
 * @returns {JSX.Element} The Contact page.
 */
function Contact() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          className="text-5xl font-bold text-center text-dark mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <ContactForm />
          </motion.div>

          {/* Contact Info & Map Section */}
          <motion.div
            className="flex flex-col space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-dark mb-6">Detail Kontak</h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-center">
                  <MapPin size={24} className="text-primary mr-3" />
                  <span>Jl. Raya Grosir No. 123, Blok A, Jakarta Pusat, 10120, Indonesia</span>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-primary mr-3" />
                  <span>+62 812 3456 7890</span>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-primary mr-3" />
                  <span>info@ajatsudrajatgrosir.com</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-dark mb-4">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 rounded-md overflow-hidden">
                {/* Placeholder for Google Maps iframe or image */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.666423590401!2d106.8295181147689!3d-6.17539249552906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2a7671107%3A0x40e7912d3c9940!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location on Map"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;