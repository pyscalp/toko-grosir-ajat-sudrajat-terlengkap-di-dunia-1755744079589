import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {string} [props.variant='primary'] - The visual variant of the button ('primary', 'secondary', 'outline').
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {function} [props.onClick] - Click event handler.
 * @param {string} [props.type='button'] - Button type ('button', 'submit', 'reset').
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @returns {JSX.Element} The button component.
 */
function Button({ children, variant = 'primary', className = '', onClick, type = 'button', disabled = false }) {
  let baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-dark focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-white hover:bg-primary focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    case 'accent':
      variantClasses = 'bg-accent text-dark hover:bg-yellow-500 focus:ring-accent';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-dark focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

export default Button;