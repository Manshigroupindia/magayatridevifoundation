import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  QrCode,
  Copy,
  Check,
  Heart,
  ShieldCheck,
  Apple,
  GraduationCap,
  HeartPulse,
  Users,
  Eye,
  CheckCircle2,
  Send,
  DollarSign,
  Upload,
  X,
  Sparkles,
} from 'lucide-react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchModal } from '../components/common/SearchModal';
import {
  useDonateHero,
  useDonateWhySupport,
  useDonateUPISettings,
  useDonateInstructions,
  useDonateConfirmationConfig,
  useDonateTrust,
  useDonateCTA,
} from '../hooks/useDonateCMSContent';
import { useRouter } from '../router/Router';
import { uploadToCloudinary } from '../services/cloudinary';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export const Donate: React.FC = () => {
  const { navigate } = useRouter();

  // CMS Hooks
  const { hero } = useDonateHero();
  const { whySupport } = useDonateWhySupport();
  const { upiSettings } = useDonateUPISettings();
  const { instructions } = useDonateInstructions();
  const { confirmationConfig } = useDonateConfirmationConfig();
  const { trust } = useDonateTrust();
  const { cta } = useDonateCTA();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [donationDate, setDonationDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState('');
  const [confirmationChecked, setConfirmationChecked] = useState(false);

  // Screenshot Upload State
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [screenshotPublicId, setScreenshotPublicId] = useState('');
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);

  // Submit Feedback State
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // SEO setup
  useEffect(() => {
    document.title = 'Donate | Ma Gayatri Devi Foundation';
    window.scrollTo(0, 0);
  }, []);

  const handleCopyUPI = () => {
    if (!upiSettings?.upiId) return;
    navigator.clipboard.writeText(upiSettings.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingScreenshot(true);
    try {
      const res = await uploadToCloudinary(file);
      setScreenshotUrl(res.secure_url || res.url || '');
      setScreenshotPublicId(res.public_id || res.publicId || '');
    } catch (err: any) {
      alert('Failed to upload screenshot. Please try again.');
    } finally {
      setUploadingScreenshot(false);
    }
  };

  const handleSubmitConfirmation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationChecked) {
      setSubmitError('Please confirm that you have made the donation using UPI.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        amount: Number(amount) || amount.trim(),
        transactionId: transactionId.trim(),
        donationDate,
        message: message.trim(),
        screenshotUrl: screenshotUrl || '',
        screenshotPublicId: screenshotPublicId || '',
        confirmation: true,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'donationSubmissions'), payload);

      setSubmitSuccess(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setAmount('');
      setTransactionId('');
      setMessage('');
      setScreenshotUrl('');
      setScreenshotPublicId('');
      setConfirmationChecked(false);
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit donation details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToUPI = () => {
    const el = document.getElementById('upi-donation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Dynamic QR Code Generation URL
  const upiIdClean = upiSettings?.upiId || 'magayatridevi@upi';
  const merchantNameClean = upiSettings?.merchantName || 'Ma Gayatri Devi Foundation';
  const upiString = `upi://pay?pa=${encodeURIComponent(upiIdClean)}&pn=${encodeURIComponent(
    merchantNameClean
  )}&cu=INR`;
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(
    upiString
  )}`;

  // Helper function to resolve dynamic Lucide icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Apple':
        return <Apple className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Eye':
        return <Eye className="w-5 h-5" />;
      case 'QrCode':
        return <QrCode className="w-5 h-5" />;
      case 'DollarSign':
        return <DollarSign className="w-5 h-5" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'Send':
        return <Send className="w-5 h-5" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Navbar */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* ==================================================
          1. DONATION HERO
         ================================================== */}
      <section className="relative min-h-[220px] sm:min-h-[340px] lg:min-h-[400px] flex items-center justify-center pt-20 pb-10 sm:pt-32 sm:pb-16 overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('${
              hero.bgImage ||
              'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop'
            }')`,
          }}
        />
        {/* Dark Green Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-emerald-950/85 to-slate-950/90" />

        <div className="container relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3 sm:space-y-5"
          >
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{hero.badge || 'SUPPORT OUR MISSION'}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
              {hero.title || 'Your Support Can Create A Difference'}
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-base lg:text-lg text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
              {hero.description ||
                'Your contribution can help Ma Gayatri Devi Foundation continue supporting children, women, homeless people and vulnerable communities through food, education, healthcare, skill development and community initiatives.'}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button
                onClick={scrollToUPI}
                className="btn-accent px-6 py-3.5 sm:px-8 text-sm font-bold rounded-2xl shadow-xl w-full sm:w-auto min-h-[44px]"
              >
                {hero.primaryBtnText || 'Donate Now'}
              </button>
              <button
                onClick={() => navigate('/about')}
                className="px-6 py-3.5 sm:px-8 text-sm font-bold rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all w-full sm:w-auto min-h-[44px]"
              >
                {hero.secondaryBtnText || 'Learn About Us'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          2. WHY YOUR SUPPORT MATTERS
         ================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 aspect-4/3 sm:aspect-square">
                <img
                  src={
                    whySupport.mainImage ||
                    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop'
                  }
                  alt="Why Support Us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg">
                  <p className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
                    GRASSROOTS IMPACT
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Transparent, community-driven social action across India.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                  {whySupport.badge || 'WHY SUPPORT US'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                  {whySupport.title || 'Every Contribution Can Help Create Change'}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {whySupport.description ||
                    'At Ma Gayatri Devi Foundation, we believe that positive change is possible when people come together. Your support helps us continue our efforts to reach communities and provide meaningful assistance where it is needed most.'}
                </p>
              </div>

              {/* 4 Benefit Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {(whySupport.points || []).map((pt, idx) => (
                  <div
                    key={pt.id || idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 hover:border-emerald-300 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      {getIcon(pt.iconName)}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{pt.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pt.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================
          3. DONATE VIA UPI (MAIN DONATION SECTION)
         ================================================== */}
      <section id="upi-donation" className="py-16 sm:py-24 bg-slate-100 relative">
        <div className="container max-w-5xl mx-auto px-4 space-y-10">
          {/* Section Heading */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <QrCode className="w-3.5 h-3.5" />
              DIRECT UPI DONATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Donate Through UPI
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Scan the QR code using any supported UPI app or use the UPI ID to make your contribution.
            </p>
          </div>

          {/* Main UPI Payment Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-12 shadow-xl border border-slate-200/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* LEFT: Large Dynamically Generated QR Code */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative p-5 bg-white rounded-3xl border-4 border-emerald-600/30 shadow-2xl w-full max-w-[280px] sm:max-w-[320px] aspect-square flex items-center justify-center">
                  <img
                    src={qrCodeImageUrl}
                    alt="Scan UPI QR Code to Donate"
                    className="w-full h-full object-contain rounded-2xl"
                  />
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  SCAN WITH ANY UPI APP
                </p>
              </div>

              {/* RIGHT: UPI Details & Copy Button */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    OFFICIAL UPI DETAILS
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    {merchantNameClean}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {upiSettings?.description ||
                      'Donate any amount you wish. The amount can be entered directly in your UPI app after scanning the QR code or using the UPI ID.'}
                  </p>
                </div>

                {/* UPI ID Display & Copy */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                    UPI ID (VPA)
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <span className="font-mono font-extrabold text-slate-900 text-lg sm:text-xl break-all">
                      {upiIdClean}
                    </span>
                    <button
                      onClick={handleCopyUPI}
                      className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>UPI ID copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy UPI ID</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Clear Instruction Notice */}
                <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-900 text-xs font-semibold leading-relaxed flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-emerald-950">No Fixed Amount Required</p>
                    <p className="text-emerald-800/90 text-xs mt-0.5">
                      Donate any amount you wish. The amount can be entered directly in your UPI app after scanning the QR code or using the UPI ID.
                    </p>
                  </div>
                </div>

                {/* UPI App Icons / Badges */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    SUPPORTED UPI APPLICATIONS
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI', 'Amazon Pay', 'Any Bank App'].map(
                      (app) => (
                        <span
                          key={app}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[11px]"
                        >
                          {app}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          4. DONATION INSTRUCTIONS
         ================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              EASY STEPS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              {instructions?.title || 'How To Donate'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(instructions?.steps || []).map((step, idx) => (
              <div
                key={step.id || idx}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4 hover:border-emerald-300 transition-all duration-300 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-emerald-600 font-mono">
                    {step.stepNumber || `0${idx + 1}`}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-emerald-700 flex items-center justify-center shadow-xs">
                    {getIcon(step.iconName)}
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          5. DONATION CONFIRMATION FORM
         ================================================== */}
      {confirmationConfig?.enabled !== false && (
        <section id="confirmation-form" className="py-16 sm:py-24 bg-slate-900 text-white relative">
          <div className="container max-w-3xl mx-auto px-4 space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
                CONFIRMATION RECORD
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                {confirmationConfig?.title || 'Donation Confirmation'}
              </h2>
              <p className="text-emerald-100/80 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                {confirmationConfig?.description ||
                  'If you have already made a donation and would like to share your payment details with us, please submit the form below.'}
              </p>
            </div>

            {submitSuccess ? (
              <div className="p-8 rounded-3xl bg-emerald-950/80 border border-emerald-500/40 text-center space-y-4 shadow-2xl">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Details Received</h3>
                <p className="text-sm text-emerald-100/90 max-w-md mx-auto leading-relaxed">
                  {confirmationConfig?.successMessage ||
                    'Thank you for your support. Your donation details have been submitted successfully.'}
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20"
                >
                  Submit Another Record
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitConfirmation}
                className="bg-slate-950 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl space-y-6"
              >
                {submitError && (
                  <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-bold">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Donation Amount (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="e.g. 500"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Transaction / UTR Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g. 3145XXXXXXXX"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Donation Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={donationDate}
                      onChange={(e) => setDonationDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Message / Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add a message or dedication..."
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-base md:text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                {/* Screenshot Upload Option */}
                {confirmationConfig?.allowScreenshot !== false && (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Payment Screenshot (Optional)
                    </label>
                    {screenshotUrl ? (
                      <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 max-h-48 w-48 flex items-center justify-center">
                        <img
                          src={screenshotUrl}
                          alt="Screenshot Preview"
                          className="max-h-48 object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setScreenshotUrl('');
                            setScreenshotPublicId('');
                          }}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white"
                          title="Remove Screenshot"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-emerald-400 cursor-pointer transition-colors">
                        <Upload className="w-4 h-4" />
                        <span>{uploadingScreenshot ? 'Uploading...' : 'Upload Payment Screenshot'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleScreenshotUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                )}

                {/* Mandatory Checkbox */}
                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer text-xs font-medium text-slate-300">
                    <input
                      type="checkbox"
                      required
                      checked={confirmationChecked}
                      onChange={(e) => setConfirmationChecked(e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-emerald-500 rounded focus:ring-emerald-500/30"
                    />
                    <span>I confirm that I have made the donation using the UPI payment method.</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting || !confirmationChecked}
                  className="btn-accent w-full py-4 text-sm font-bold rounded-2xl shadow-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Record...' : 'Submit Donation Details'}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* ==================================================
          6. TRANSPARENCY / TRUST SECTION
         ================================================== */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container max-w-6xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              TRANSPARENCY & INTEGRITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              {trust?.title || 'Your Trust Matters To Us'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {trust?.description ||
                'We believe that transparency and responsibility are essential when working for the community. We are committed to using the support we receive towards our social initiatives and activities.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(trust?.points || []).map((pt, idx) => (
              <div
                key={pt.id || idx}
                className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3 text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                  {getIcon(pt.iconName)}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{pt.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          7. FINAL CTA
         ================================================== */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white p-8 sm:p-14 shadow-2xl text-center space-y-6">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
              style={{
                backgroundImage: `url('${
                  cta?.bgImage ||
                  'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1600&auto=format&fit=crop'
                }')`,
              }}
            />
            <div className="relative z-10 space-y-4 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-display">
                {cta?.title || 'Together, We Can Make A Difference'}
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                {cta?.description ||
                  'Your support can help us continue our efforts to serve communities and create opportunities for a better future.'}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button
                  onClick={scrollToUPI}
                  className="btn-accent px-8 py-3.5 text-sm font-bold rounded-2xl shadow-xl w-full sm:w-auto"
                >
                  {cta?.primaryBtnText || 'Donate Now'}
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="px-8 py-3.5 text-sm font-bold rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all w-full sm:w-auto"
                >
                  {cta?.secondaryBtnText || 'Contact Us'}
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
