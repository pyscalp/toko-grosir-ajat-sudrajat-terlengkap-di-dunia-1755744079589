// src/components/ContactForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import Button from './Button';
import { motion } from 'framer-motion';

/**
 * Reusable FormField component for input elements.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.name - The name attribute for the input.
 * @param {string} [props.type='text'] - The type of input field (e.g., 'text', 'email', 'textarea').
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} props.error - The error object for the field from react-hook-form.
 * @param {object} [props.validationRules={}] - Validation rules for react-hook-form.
 * @returns {JSX.Element} The form field component.
 */
function FormField({ label, name, type = 'text', register, error, validationRules = {} }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name, validationRules)}
          rows="4"
          className={`mt-1 block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm`}
        ></textarea>
      ) : (
        <input
          type={type}
          id={name}
          {...register(name, validationRules)}
          className={`mt-1 block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm`}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
}

/**
 * Contact Form component.
 * @returns {JSX.Element} The contact form.
 */
function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    console.log('Form data submitted:', data);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after successful submission
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-8 rounded-lg shadow-lg max-w-lg mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h3 className="text-2xl font-bold text-dark mb-6 text-center">Kirim Pesan kepada Kami</h3>

      <FormField
        label="Nama Lengkap"
        name="name"
        register={register}
        error={errors.name}
        validationRules={{ required: 'Nama lengkap wajib diisi.' }}
      />

      <FormField
        label="Email"
        name="email"
        type="email"
        register={register}
        error={errors.email}
        validationRules={{
          required: 'Email wajib diisi.',
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
            message: 'Alamat email tidak valid.'
          }
        }}
      />

      <FormField
        label="Subjek"
        name="subject"
        register={register}
        error={errors.subject}
        validationRules={{ required: 'Subjek pesan wajib diisi.' }}
      />

      <FormField
        label="Pesan Anda"
        name="message"
        type="textarea"
        register={register}
        error={errors.message}
        validationRules={{ required: 'Pesan wajib diisi.', minLength: { value: 10, message: 'Pesan minimal 10 karakter.' } }}
      />

      <Button
        type="submit"
        variant="primary"
        className="w-full mt-6"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
      </Button>
    </motion.form>
  );
}

export default ContactForm;