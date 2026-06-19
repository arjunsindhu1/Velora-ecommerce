import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/products';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, MessageCircle, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContactView: React.FC = () => {
  const { showNotification } = useApp();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  
  // Form input states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate real high-end SaaS email submission transition
    setTimeout(() => {
      setIsSubmitting(false);
      showNotification(`Enquiry from "${formData.name}" received. Our concierge will contact you shortly.`);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  const handleLaunchWhatsAppChat = () => {
    const text = `Hello VELORA Concierge Team,\n\nI am reaching out to discuss custom sizing and general apparel pre-order coordinates. Please connect me to a luxury stylist.\n\nThank You.`;
    const escapedText = encodeURIComponent(text);
    window.open(`https://wa.me/918199819994?text=${escapedText}`, '_blank');
  };

  return (
    <div id="contact-us-view" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Editorial Title Banner */}
      <div className="pt-8 pb-12 border-b border-zinc-100 dark:border-zinc-900 mb-16">
        <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] font-semibold uppercase">CONCIERGE DESK</span>
        <h1 
          className="text-3.5xl sm:text-4.5xl md:text-5xl font-light text-zinc-950 dark:text-white mt-1.5 mb-4"
          style={{ fontFamily: 'Georgia, ui-serif, Cambria, serif' }}
        >
          Connect With Our <span className="italic font-normal text-[#C9A96E]">Stylists</span>.
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed font-light">
          Whether adjusting standard sizes, requesting custom bulk tailoring previews, or initiating secure returns processes, our premium concierge channels are ready 24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-start">
        
        {/* Contact details coordinate panels */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-2 bg-zinc-50 dark:bg-zinc-900/40 p-8 border border-zinc-100 dark:border-zinc-900">
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">CLIENT ASSISTANCE</span>
            <h3 className="text-xl font-serif text-zinc-900 dark:text-white font-medium mb-3">Live Styling Concierge</h3>
            
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light mb-6">
              Skip traditional emails. Our team coordinates directly on WhatsApp so you can exchange size details, physical measurements, and lookbook links instantly.
            </p>

            <button
              id="cta-contact-whatsapp"
              onClick={handleLaunchWhatsAppChat}
              className="w-full py-3.5 bg-[#C9A96E] hover:bg-[#Bca062] text-white text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current text-white" />
              <span>TEXT STYLIST ON WHATSAPP</span>
            </button>
          </div>

          <div className="flex flex-col gap-6.5 px-3">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-none border border-zinc-100 dark:border-zinc-800 shrink-0">
                <MapPin className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-mono tracking-widest font-bold text-zinc-800 dark:text-zinc-200 uppercase">SARTORIAL HEADQUARTERS</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1">Sartorial House, 12 Giza Block, New Delhi, India</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-none border border-zinc-100 dark:border-zinc-800 shrink-0">
                <Mail className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-mono tracking-widest font-bold text-zinc-800 dark:text-zinc-200 uppercase">CORRESPONDENCE CHANNELS</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1">
                  General: <a href="mailto:concierge@velora.com" className="hover:underline text-zinc-800 dark:text-white font-medium">concierge@velora.com</a><br />
                  Press & Alliance: <a href="mailto:media@velora.com" className="hover:underline text-zinc-800 dark:text-white font-medium">media@velora.com</a>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-none border border-zinc-100 dark:border-zinc-800 shrink-0">
                <Phone className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-mono tracking-widest font-bold text-zinc-800 dark:text-zinc-200 uppercase">VOICE HELPLINE</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1">
                  Styling: <a href="tel:+918199819994" className="hover:underline text-zinc-800 dark:text-white font-medium">+91 8199819994</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Us Interactive Form (Right screen) */}
        <div id="contact-form-panel" className="lg:col-span-7 p-8 border border-zinc-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 text-left">
          <h3 className="text-xl font-serif text-zinc-950 dark:text-white font-medium mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C9A96E]" />
            <span>Launch Client Enquiry</span>
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono tracking-widest font-semibold text-zinc-400 uppercase">YOUR NAME *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Arjun K."
                  className="bg-transparent border border-zinc-200 dark:border-zinc-800 text-xs font-mono tracking-widest px-4 py-3.5 focus:outline-none focus:border-[#C9A96E] text-zinc-900 dark:text-white"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-mono tracking-widest font-semibold text-zinc-400 uppercase">EMAIL ADRESS *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., arjun@example.com"
                  className="bg-transparent border border-zinc-200 dark:border-zinc-800 text-xs font-mono tracking-widest px-4 py-3.5 focus:outline-none focus:border-[#C9A96E] text-zinc-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-mono tracking-widest font-semibold text-zinc-400 uppercase">TELEPHONE CALL COORDINATES (WITH COUNTRY CODE)</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g., +91 99999 99999"
                className="bg-transparent border border-zinc-200 dark:border-zinc-800 text-xs font-mono tracking-widest px-4 py-3.5 focus:outline-none focus:border-[#C9A96E] text-zinc-900 dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-mono tracking-widest font-semibold text-zinc-400 uppercase">YOUR ENQUIRY INSTRUCTIONS *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Detail the sizing modifications or lookbook product codes you are interested in..."
                className="bg-transparent border border-zinc-200 dark:border-zinc-800 text-xs px-4 py-3.5 focus:outline-none focus:border-[#C9A96E] text-zinc-900 dark:text-white font-sans leading-relaxed resize-none"
              />
            </div>

            <button
              id="submit-enquiry-btn"
              type="submit"
              disabled={isSubmitting}
              className="mt-2 py-4 bg-black dark:bg-white text-white dark:text-black hover:bg-[#C9A96E] dark:hover:bg-[#C9A96E] hover:text-white text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 shadow-sm"
            >
              {isSubmitting ? (
                <span>AUTHORIZING...</span>
              ) : (
                <>
                  <span>SUBMIT CLIENT ENQUIRY</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Expandable FAQs Accordions Section */}
      <section id="faq-section" className="border-t border-zinc-100 dark:border-zinc-900 pt-20">
        <div className="text-center mb-12">
          <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] font-semibold uppercase">COMMON RESOLUTIONS</span>
          <h2 className="text-3xl font-serif text-zinc-950 dark:text-white mt-1">Frequently Answered Queries</h2>
          <div className="w-10 h-0.5 bg-[#C9A96E] mx-auto mt-4" />
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="border border-zinc-100 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/20 text-left transition-all duration-300"
              >
                <button
                  id={`faq-toggle-trigger-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-zinc-900 dark:text-white font-serif text-sm sm:text-base font-medium focus:outline-none"
                >
                  <span>{faq.question}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-[#C9A96E]" /> : <ChevronDown className="w-4 h-4 text-[#C9A96E]" />}
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light leading-relaxed border-t border-zinc-100/30 dark:border-zinc-900/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
