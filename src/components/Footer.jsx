import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

/**
 * Footer component for the website.
 * @returns {JSX.Element} The footer component.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold text-white mb-4">Toko Grosir Ajat Sudrajat</h3>
          <p className="text-sm">
            Solusi grosir terlengkap untuk kebutuhan bisnis Anda. Kami berkomitmen menyediakan produk berkualitas dengan harga terbaik.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-secondary transition-colors duration-200">Beranda</Link></li>
            <li><Link to="/about" className="hover:text-secondary transition-colors duration-200">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-secondary transition-colors duration-200">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-secondary transition-colors duration-200">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition-colors duration-200">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <MapPin size={18} className="mr-2 text-secondary" />
              <span>Jl. Raya Grosir No. 123, Jakarta, Indonesia</span>
            </li>
            <li className="flex items-center">
              <Phone size={18} className="mr-2 text-secondary" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center">
              <Mail size={18} className="mr-2 text-secondary" />
              <span>info@ajatsudrajatgrosir.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-light hover:text-secondary transition-colors duration-200">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="text-light hover:text-secondary transition-colors duration-200">
              <Twitter size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="text-light hover:text-secondary transition-colors duration-200">
              <Instagram size={24} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-light hover:text-secondary transition-colors duration-200">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
        &copy; {currentYear} Toko Grosir Ajat Sudrajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;