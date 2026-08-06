import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Twitter, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import FadeIn from '../animations/FadeIn';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });
  const [status, setStatus] = useState({
    type: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Your EmailJS credentials
    const SERVICE_ID = 'service_spwzthm';
    const TEMPLATE_ID = 'template_mr4vwi9';
    const PUBLIC_KEY = 'N9SwsIHE6G7vCgBfO';

    // Prepare template parameters
    const templateParams = {
      user_name: formData.user_name,
      user_email: formData.user_email,
      message: formData.message,
      date: new Date().toLocaleString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      reply_to: formData.user_email, // This sets the reply-to address
    };

    try {
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      
      console.log('Email sent successfully:', result.text);
      
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      });
      
      // Clear form
      setFormData({ user_name: '', user_email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      
      // Fallback: Open Gmail with pre-filled email
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.user_name}`);
      const body = encodeURIComponent(
        `Name: ${formData.user_name}\n` +
        `Email: ${formData.user_email}\n\n` +
        `Message:\n${formData.message}`
      );
      
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=olubiyiisaacanu@gmail.com&su=${subject}&body=${body}`, '_blank');
      
      setStatus({
        type: 'error',
        message: 'Opening Gmail as backup... Please send the email manually if nothing happens.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'olubiyiisaacanu@gmail.com',
      href: 'mailto:olubiyiisaacanu@gmail.com'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'Kingice97',
      href: 'https://github.com/Kingice97'
    },
    {
      icon: Twitter,  // Changed from Linkedin
      label: 'X (Twitter)',
      value: '@IcekidOlubiyi',
      href: 'https://x.com/IcekidOlubiyi'
    }
  ];

  return (
    <section id="contact" className="relative py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Let's work together on your next project"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <FadeIn direction="left">
            <div className="glass-light rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-dark-900 dark:text-white mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 md:w-6 md:h-6 text-primary-500" />
                Send a Message
              </h3>
              
              <form ref={form} onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label htmlFor="user_name" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-dark-900 dark:text-white text-sm md:text-base"
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                </div>
                
                <div>
                  <label htmlFor="user_email" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    value={formData.user_email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-dark-900 dark:text-white text-sm md:text-base"
                    placeholder="john@example.com"
                    autoComplete="email"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-dark-900 dark:text-white text-sm md:text-base resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Status Messages */}
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl flex items-start gap-3 ${
                      status.type === 'success' 
                        ? 'bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20' 
                        : 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${
                      status.type === 'success' 
                        ? 'text-green-700 dark:text-green-300' 
                        : 'text-red-700 dark:text-red-300'
                    }`}>
                      {status.message}
                    </p>
                  </motion.div>
                )}
                
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={isSubmitting ? Loader : Send}
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn direction="right">
            <div className="space-y-4 md:space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-light rounded-2xl p-4 md:p-6 flex items-center gap-4 hover-lift block"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 md:w-6 md:h-6 text-primary-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs md:text-sm text-dark-500 dark:text-dark-400">
                      {info.label}
                    </div>
                    <div className="text-base md:text-lg font-semibold text-dark-900 dark:text-white truncate">
                      {info.value}
                    </div>
                  </div>
                </motion.a>
              ))}

              {/* Availability Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="glass-light rounded-2xl p-5 md:p-6"
              >
                <h4 className="text-base md:text-lg font-semibold text-dark-900 dark:text-white mb-4">
                  Availability
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Available for freelance projects</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-blue-500 flex-shrink-0" />
                    <span>Open to full-time opportunities</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>Interested in collaborations</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Contact;