'use client';

import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { useState } from 'react';
import { showSuccessToast, showErrorToast } from '@/utils/toast';

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      showErrorToast('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      // API call will be made here
      showSuccessToast('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      showErrorToast('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-20 bg-black text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-xl text-gray-300">We'd love to hear from you. Send us a message!</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact info */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="text-primary text-3xl">
                    <FiPhone />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-black mb-1">Phone</h3>
                    <p className="text-text-secondary">+91-XXXXXXXXXX</p>
                    <p className="text-text-light text-sm">Mon-Fri, 10AM-6PM IST</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="text-primary text-3xl">
                    <FiMail />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-black mb-1">Email</h3>
                    <p className="text-text-secondary">support@heliolabs.com</p>
                    <p className="text-text-light text-sm">We reply within 24 hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="text-primary text-3xl">
                    <FiMapPin />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-black mb-1">Address</h3>
                    <p className="text-text-secondary">India</p>
                    <p className="text-text-light text-sm">Available for wholesale inquiries</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.form
              onSubmit={handleSubmit}
              className="lg:col-span-2 bg-light-gray rounded-lg p-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-neutral rounded-lg focus:outline-none focus:border-primary"
                    placeholder="Your name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-neutral rounded-lg focus:outline-none focus:border-primary"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-neutral rounded-lg focus:outline-none focus:border-primary"
                    placeholder="+91..."
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-neutral rounded-lg focus:outline-none focus:border-primary"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-text-primary mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-neutral rounded-lg focus:outline-none focus:border-primary resize-none"
                    placeholder="Your message..."
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <FiSend />
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
}
