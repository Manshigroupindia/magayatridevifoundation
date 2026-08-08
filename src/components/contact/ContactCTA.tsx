import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useContact } from '../../context/ContactContext';

export const ContactCTA: React.FC = () => {
  const { contact } = useContact();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', interest: 'General Inquiry', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16 bg-surface-container-low/40 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="GET IN TOUCH"
          title="Connect With Our Team & Volunteer Community"
          description="Have questions about our initiatives, corporate partnerships, or volunteering? Reach out to us anytime."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 rounded-[28px] border border-emerald-100 space-y-6"
            >
              <h3 className="font-display font-bold text-2xl text-primary mb-2">
                Headquarters & Reach
              </h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Our main administrative headquarters coordinates grassroots operations across 50+ district hubs.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/80 border border-emerald-100">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-xs uppercase text-primary tracking-wider mb-1">Registered Address</h4>
                    <p className="text-xs text-on-surface">
                      {contact.organizationName || 'Ma Gayatri Devi Foundation'}, {contact.address}, {contact.city} - {contact.pinCode}, {contact.state}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/80 border border-emerald-100">
                  <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-xs uppercase text-primary tracking-wider mb-1">Email Us</h4>
                    <p className="text-xs text-on-surface">{contact.email}</p>
                    {contact.altEmail && <p className="text-xs text-on-surface-variant">{contact.altEmail}</p>}
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/80 border border-emerald-100">
                  <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-xs uppercase text-primary tracking-wider mb-1">Helpline & WhatsApp</h4>
                    <p className="text-xs text-on-surface">{contact.phone} {contact.altPhone ? `/ ${contact.altPhone}` : ''}</p>
                    <p className="text-xs text-on-surface-variant">{contact.workingHours || 'Mon - Sat: 9:00 AM - 7:00 PM IST'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 md:p-10 rounded-[28px] border border-emerald-100 shadow-xl"
            >
              <h3 className="font-display font-bold text-2xl text-primary mb-2">
                Send Us A Message
              </h3>
              <p className="text-sm text-on-surface-variant mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
                  <h4 className="font-display font-bold text-xl text-primary mb-2">Message Sent Successfully!</h4>
                  <p className="text-xs text-on-surface-variant">Thank you for reaching out. We will connect with you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-primary mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-primary mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary mb-2">I am interested in *</label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Volunteering">Volunteering Opportunities</option>
                        <option value="CSR Partnership">Corporate CSR Partnership</option>
                        <option value="80G Tax Tax Receipt">80G Tax Receipt Support</option>
                        <option value="Media & Press">Media & Press</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary mb-2">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can we help or collaborate?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary px-8 py-3.5 text-sm font-semibold w-full shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
