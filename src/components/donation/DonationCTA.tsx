import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { SectionHeading } from '../common/SectionHeading';
import { UpiQRCode } from '../common/UpiQRCode';
import { useDonationSettings } from '../../hooks/useCMSContent';
import { Check, QrCode, Copy, Send } from 'lucide-react';

interface DonationCTAProps {
  id?: string;
}

export const DonationCTA: React.FC<DonationCTAProps> = ({ id = 'donation' }) => {
  const { donationSettings } = useDonationSettings();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    city: '',
    utrNumber: '',
    amount: '',
    message: '',
  });

  const upiId = donationSettings.upiId || 'magayatridevi@upi';

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber || !formData.utrNumber) {
      alert('Please enter your full name, phone number, and UTR transaction number.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'donationSubmissions'), {
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err: any) {
      alert(err.message || 'Failed to submit donation details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={id} className="py-24 px-6 md:px-16 bg-gradient-to-br from-emerald-950 via-primary-dark to-emerald-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          badge="DIRECT CONTRIBUTE"
          title="Empower Change With Your Generosity"
          description="Donate directly via UPI or Bank Transfer, and confirm your transaction details below to receive your 80G tax receipt."
          light={true}
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT SIDE: QR Code Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-panel rounded-[32px] p-8 md:p-10 text-on-surface border border-white/30 shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white mb-4 shadow-md">
              <QrCode className="w-6 h-6" />
            </div>

            <h3 className="font-display font-bold text-2xl text-primary mb-2">
              Support Our Mission
            </h3>

            <p className="text-xs md:text-sm text-on-surface-variant mb-6 leading-relaxed max-w-sm">
              {donationSettings.description ||
                'Every contribution, big or small, helps us provide free healthcare, plant native forests, and educate underprivileged children.'}
            </p>

            {/* Dynamic UPI QR Code Card */}
            <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-md mb-6 relative group flex flex-col items-center">
              <UpiQRCode upiId={upiId} merchantName={donationSettings.merchantName} size={200} />

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-t border-gray-100 pt-3 w-full">
                <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
              </div>
            </div>

            {/* UPI ID Pill & Copy Button */}
            <div className="w-full max-w-sm bg-emerald-50/90 rounded-2xl p-3.5 border border-emerald-200 flex items-center justify-between gap-2 mb-4">
              <div className="flex flex-col items-start truncate">
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">Official UPI ID</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-primary truncate max-w-[200px]">{upiId}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyUpi}
                className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-semibold flex items-center gap-1 hover:bg-primary-dark transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Optional Bank Transfer Accordion */}
            {donationSettings.accountNumber && (
              <div className="w-full max-w-sm bg-white/90 rounded-2xl p-4 border border-emerald-100 text-left text-xs space-y-1.5 mb-4">
                <p className="font-bold text-emerald-950 uppercase tracking-wider text-[10px]">Direct Bank Wire Transfer</p>
                <p><span className="font-semibold text-slate-600">Bank:</span> {donationSettings.bankName}</p>
                <p><span className="font-semibold text-slate-600">Account Name:</span> {donationSettings.accountHolder}</p>
                <p><span className="font-semibold text-slate-600">Account No:</span> <span className="font-mono font-bold">{donationSettings.accountNumber}</span></p>
                <p><span className="font-semibold text-slate-600">IFSC Code:</span> <span className="font-mono font-bold">{donationSettings.ifscCode}</span></p>
              </div>
            )}

            {/* Note */}
            <p className="text-xs text-on-surface-variant/90 leading-normal">
              Scan the QR code using any UPI app and donate any amount of your choice.
            </p>
          </motion.div>

          {/* RIGHT SIDE: Donation Confirmation Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white text-on-surface rounded-[32px] p-8 md:p-10 border border-emerald-100 shadow-2xl"
          >
            <div className="mb-6">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-primary mb-2">
                Confirm Your Donation
              </h3>
              <p className="text-xs md:text-sm text-on-surface-variant">
                Submitted details are used to issue your official tax receipt (Section 80G) and confirm your payment.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 px-6 rounded-2xl bg-emerald-50 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-4 shadow-md">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h4 className="font-display font-bold text-2xl text-primary mb-2">
                  Donation Receipt Request Received!
                </h4>
                <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto mb-6">
                  Thank you, <span className="font-bold text-primary">{formData.fullName || 'Generous Donor'}</span>. We have logged your transaction UTR details. Our team will verify and dispatch your 80G Tax Exemption receipt shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      mobileNumber: '',
                      email: '',
                      city: '',
                      utrNumber: '',
                      amount: '',
                      message: '',
                    });
                  }}
                  className="btn-primary px-8 py-3 text-sm font-semibold shadow-md"
                >
                  Submit Another Transaction
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">City *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. New Delhi"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">Transaction ID / UTR Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="12-digit UTR or Txn Ref No."
                      value={formData.utrNumber}
                      onChange={(e) => setFormData({ ...formData, utrNumber: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary mb-1.5">Donation Amount (Optional)</label>
                    <input
                      type="number"
                      placeholder="e.g. 1000"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Message / Note</label>
                  <textarea
                    rows={3}
                    placeholder="Any message for our ground team or cause preference..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-emerald-100 outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-4 text-base font-bold shadow-xl hover:shadow-glow flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                  {submitting ? 'Submitting UTR Details...' : 'Submit Confirmation & Request Receipt'}
                </button>

                {/* Small Trust Badges below form */}
                <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs font-semibold text-on-surface-variant">
                  <span className="flex items-center justify-center gap-1.5 text-primary">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Secure Donation
                  </span>
                  <span className="flex items-center justify-center gap-1.5 text-primary">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Transparent NGO
                  </span>
                  <span className="flex items-center justify-center gap-1.5 text-primary">
                    <Check className="w-4 h-4 text-emerald-600" />
                    100% Used for Welfare
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
