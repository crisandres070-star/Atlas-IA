import React, { useState } from 'react';
import { motion } from 'framer-motion';
import config from '../config'; // Assuming config.js is in the root directory

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid =
      formData.name.trim() !== '' &&
      emailRegex.test(formData.email) &&
      formData.message.trim() !== '';
    setIsFormValid(isValid);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    validateForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000); // Reset success animation after 3 seconds
    }
  };

  return (
    <div className="bg-black text-white min-h-screen flex flex-col md:flex-row">
      {/* Left Column */}
      <div className="flex-1 flex flex-col justify-center items-start p-8">
        <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-neon">
          HABLA CON EL EQUIPO
        </h1>
        <div className="mt-4 text-lg">
          <p>{config.contact.email}</p>
          <p>{config.contact.phone}</p>
          <p>{config.contact.address}</p>
        </div>
      </div>

      {/* Right Column */}
      <motion.div
        className="flex-1 flex flex-col justify-center items-start p-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {isSubmitted && (
          <motion.div
            className="text-neon text-lg mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            ¡Formulario enviado con éxito!
          </motion.div>
        )}
        <form className="w-full" onSubmit={handleSubmit}>
          <label className="block text-sm font-bold mb-2" htmlFor="name">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 focus:border-neon focus:outline-none text-white p-2 mb-4"
          />

          <label className="block text-sm font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 focus:border-neon focus:outline-none text-white p-2 mb-4"
          />

          <label className="block text-sm font-bold mb-2" htmlFor="message">
            Mensaje
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 focus:border-neon focus:outline-none text-white p-2 mb-4"
            rows="5"
          ></textarea>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`bg-neon text-black font-bold py-2 px-4 hover:bg-white transition-colors ${
              isFormValid ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            Enviar
          </button>
        </form>
      </motion.div>

      {/* Disclaimer */}
      <div className="absolute bottom-2 left-2 text-xs text-gray-500">
        ESTE ES UN PROYECTO ACADÉMICO NO AFILIADO A NIKE INC.
      </div>
    </div>
  );
};

export default ContactPage;