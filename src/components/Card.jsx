import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes for the card container.
 * @param {boolean} [props.animated=false] - Whether the card should have a fade-in animation.
 * @returns {JSX.Element} The card component.
 */
function Card({ children, className = '', animated = false }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
      variants={animated ? cardVariants : undefined}
      initial={animated ? "hidden" : undefined}
      whileInView={animated ? "visible" : undefined}
      viewport={animated ? { once: true, amount: 0.3 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export default Card;