import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  MessageCircle,
  Heart,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';
import { useContact } from '../context/ContactContext';
import { useRouter } from '../router/Router';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export const Contact: React.FC = () => {
  const { navigate } = useRouter();
  const { contact } = useContact(); // Single Source of Truth for Contact Data

  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Validation Error State
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // SEO setup
  useEffect(() => {
    document.title = 'Contact Us | Ma Gayatri Devi Foundation';
    window.scrollTo(0, 0);
  }, []);

  // Form Validation Handler
  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!fullName.trim()) {
      errs.fullName = 'Full Name is required.';
    }

    if (!email.trim()) {
      errs.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!phone.trim()) {
      errs.phone = 'Phone Number is required.';
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid phone number.';
    }

    if (!subject.trim()) {
      errs.subject = 'Subject is required.';
    }

    if (!message.trim()) {
      errs.message = 'Message cannot be empty.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError(null);

    try {
      const payload = {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: subject.trim(),
        message: message.trim(),
        status: 'New',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'contactMessages'), payload);

      setSubmitSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch (err: any) {
      setServerError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Construct full address string
  const fullAddress = [
    contact.address,
    contact.city,
    contact.state,
    contact.pinCode ? `PIN ${contact.pinCode}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const googleMapsDirectionsUrl =
    contact.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      fullAddress || 'Ma Gayatri Devi Foundation'
    )}`;

  // Filter available social links from Global Contact Sync
  const socialPlatforms = [
    { name: 'Facebook', url: contact.facebook, icon: Facebook, color: 'hover:text-blue-600 hover:bg-blue-50' },
    { name: 'Instagram', url: contact.instagram, icon: Instagram, color: 'hover:text-pink-600 hover:bg-pink-50' },
    { name: 'YouTube', url: contact.youtube, icon: Youtube, color: 'hover:text-red-600 hover:bg-red-50' },
    { name: 'LinkedIn', url: contact.linkedin, icon: Linkedin, color: 'hover:text-blue-700 hover:bg-blue-50' },
    { name: 'Twitter', url: contact.twitter, icon: Twitter, color: 'hover:text-sky-500 hover:bg-sky-50' },
    {
      name: 'WhatsApp',
      url: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}` : '',
      icon: MessageCircle,
      color: 'hover:text-emerald-600 hover:bg-emerald-50',
    },
  ].filter((p) => p.url && p.url.trim().length > 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navbar */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* ==================================================
          1. CONTACT HERO
         ================================================== */}
      <section className="relative min-h-[220px] sm:min-h-[340px] lg:min-h-[400px] flex items-center justify-center pt-20 pb-10 sm:pt-32 sm:pb-16 overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1600&auto=format&fit=crop')`,
          }}
        />
        {/* Dark Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-emerald-950/85 to-slate-950/90" />

        <div className="container relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-emerald-300/80">
              <button onClick={() => navigate('/')} className="hover:text-white transition-colors">
                Home
              </button>
              <span>/</span>
              <span className="text-white font-bold">Contact Us</span>
            </div>

            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GET IN TOUCH</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
              We'd Love To Hear From You
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-base lg:text-lg text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
              Have a question, want to volunteer, support our work or simply learn more about Ma Gayatri Devi Foundation? Get in touch with us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          2. CONTACT INFORMATION
         ================================================== */}
      <section className="py-10 sm:py-16 md:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              LET'S CONNECT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Reach Out To Our Team
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Reach out to us for information, support, volunteering opportunities or any other enquiry.
            </p>
          </div>

          {/* 4 Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: PHONE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3 sm:space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Call Us</h3>
                  <p className="text-xs text-slate-500">Available during working hours</p>
                  <p className="text-sm font-extrabold text-slate-900 pt-1 font-mono">
                    {contact.phone || '+91 98765 43210'}
                  </p>
                  {contact.altPhone && (
                    <p className="text-xs text-slate-500 font-mono">{contact.altPhone}</p>
                  )}
                </div>
              </div>
              <a
                href={`tel:${(contact.phone || '').replace(/\s+/g, '')}`}
                className="mt-3 sm:mt-4 w-full py-2.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Card 2: EMAIL */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3 sm:space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Email Us</h3>
                  <p className="text-xs text-slate-500">Send us your queries anytime</p>
                  <p className="text-sm font-bold text-slate-900 pt-1 break-all">
                    {contact.email || 'info@magayatridevifoundation.org'}
                  </p>
                  {contact.altEmail && (
                    <p className="text-xs text-slate-500 break-all">{contact.altEmail}</p>
                  )}
                </div>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 sm:mt-4 w-full py-2.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </motion.div>

            {/* Card 3: ADDRESS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3 sm:space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Visit Us</h3>
                  <p className="text-xs text-slate-500">Registered Office Address</p>
                  <p className="text-xs font-semibold text-slate-800 pt-1 leading-relaxed">
                    {fullAddress || 'Sector 4, Civic Center, New Delhi, Delhi - 110001'}
                  </p>
                </div>
              </div>
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 sm:mt-4 w-full py-2.5 px-4 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </motion.div>

            {/* Card 4: WORKING HOURS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3 sm:space-y-4 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">Working Hours</h3>
                  <p className="text-xs text-slate-500">Office operations schedule</p>
                  <p className="text-xs font-extrabold text-slate-900 pt-1 leading-relaxed">
                    {contact.workingHours || 'Mon - Sat: 9:00 AM - 7:00 PM IST'}
                  </p>
                </div>
              </div>
              <div className="mt-3 sm:mt-4 w-full py-2.5 px-4 rounded-xl sm:rounded-2xl bg-slate-200/60 text-slate-700 font-bold text-xs text-center">
                Open Monday - Saturday
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================
          3. CONTACT FORM
         ================================================== */}
      <section className="py-16 sm:py-24 bg-slate-100">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* LEFT: Contact Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                    SEND A MESSAGE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
                    Send Us A Message
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Fill out the form below and our team will get back to you as soon as possible.
                  </p>
                </div>

                {submitSuccess ? (
                  <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Message Sent Successfully</h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Ma Gayatri Devi Foundation. We have received your message and will get back to you soon.
                    </p>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {serverError && (
                      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-base md:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[44px]"
                        />
                        {errors.fullName && (
                          <p className="text-[11px] font-bold text-red-600 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-base md:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[44px]"
                        />
                        {errors.email && (
                          <p className="text-[11px] font-bold text-red-600 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-base md:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[44px]"
                        />
                        {errors.phone && (
                          <p className="text-[11px] font-bold text-red-600 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Subject *
                        </label>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="e.g. Volunteering, Support Inquiry"
                          className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-base md:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[44px]"
                        />
                        {errors.subject && (
                          <p className="text-[11px] font-bold text-red-600 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your query or message here..."
                        className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-base md:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                      {errors.message && (
                        <p className="text-[11px] font-bold text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-accent w-full py-4 text-xs font-bold rounded-2xl shadow-xl flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT: Visual Side Panel */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-950 text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop')`,
                }}
              />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold uppercase tracking-wider">
                  <Heart className="w-3.5 h-3.5" />
                  JOIN HANDS WITH US
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
                  Together We Can Empower Communities
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                  Whether you are an individual wanting to volunteer, a donor looking to support social causes, or an organization seeking partnership, we welcome your involvement.
                </p>
              </div>

              <div className="relative z-10 space-y-4 pt-6 border-t border-white/10">
                <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">Quick Response Commitment</p>
                  <p className="text-[11px] text-white/80">
                    Our team reviews all incoming enquiries and aims to respond within 24 to 48 business hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          4. LOCATION / MAP
         ================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              LOCATION & DIRECTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Find Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We welcome you to connect with us and learn more about our work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-lg">
            {/* LEFT: Address Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  HEADQUARTERS ADDRESS
                </p>
                <h3 className="text-xl font-black text-slate-900">{contact.organizationName || 'Ma Gayatri Devi Foundation'}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {fullAddress || 'Sector 4, Civic Center, New Delhi, Delhi - 110001'}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>{contact.phone || '+91 98765 43210'}</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>{contact.email || 'info@magayatridevifoundation.org'}</span>
                </div>
              </div>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>

            {/* RIGHT: Google Maps Embed or Dynamic Placeholder */}
            <div className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-200 relative">
              {contact.googleMapsUrl && contact.googleMapsUrl.includes('iframe') ? (
                <div
                  className="w-full h-full"
                  dangerouslySetInnerHTML={{ __html: contact.googleMapsUrl }}
                />
              ) : contact.googleMapsUrl && contact.googleMapsUrl.startsWith('http') ? (
                <iframe
                  title="Google Maps Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    fullAddress || 'Ma Gayatri Devi Foundation'
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              ) : (
                <iframe
                  title="Google Maps Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    fullAddress || 'Ma Gayatri Devi Foundation'
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          5. SOCIAL CONNECT
         ================================================== */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="container max-w-5xl mx-auto px-4 space-y-10 text-center">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              STAY INFORMED
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Connect With Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Follow our journey and stay connected with our latest initiatives and community activities.
            </p>
          </div>

          {socialPlatforms.length > 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
              {socialPlatforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${platform.name}`}
                    className={`px-6 py-4 rounded-3xl bg-white border border-slate-200/80 text-slate-800 font-bold text-sm shadow-sm hover:shadow-xl transition-all duration-300 flex items-center gap-3 group ${platform.color}`}
                  >
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>{platform.name}</span>
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">Social media profiles synced from Global Contact Sync.</p>
          )}
        </div>
      </section>

      {/* ==================================================
          6. FINAL CTA
         ================================================== */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white p-8 sm:p-14 shadow-2xl text-center space-y-6">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1600&auto=format&fit=crop')`,
              }}
            />
            <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display">
                Together, We Can Make A Difference
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Whether you want to support our work, volunteer, collaborate or simply learn more about our initiatives, we'd be happy to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => navigate('/donate')}
                  className="btn-accent px-8 py-3.5 text-sm font-bold rounded-2xl shadow-xl w-full sm:w-auto"
                >
                  Donate Now
                </button>
                <button
                  onClick={() => navigate('/about')}
                  className="px-8 py-3.5 text-sm font-bold rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all w-full sm:w-auto"
                >
                  About Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </div>
  );
};
