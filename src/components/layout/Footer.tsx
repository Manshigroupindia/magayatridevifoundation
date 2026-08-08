import React from 'react';
import { QrCode, Camera, Play, Heart, ArrowUp, Facebook, Instagram, Youtube, Linkedin, Twitter, MessageCircle } from 'lucide-react';
import { useBranding } from '../../context/BrandingContext';
import { useContact } from '../../context/ContactContext';
import { useFooterSettings } from '../../hooks/useCMSContent';

export const Footer: React.FC = () => {
  const { branding, settings } = useBranding();
  const { contact } = useContact();
  const { footerSettings } = useFooterSettings();
  
  // Single Source of Truth logo
  const logo = branding.logoUrl || branding.footerLogoUrl || branding.mobileLogoUrl;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter and sort active quick links
  const activeQuickLinks = (footerSettings.quickLinks || [])
    .filter((link) => link.enabled)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  // Filter and sort active governance links
  const activeGovernanceLinks = (footerSettings.governanceLinks || [])
    .filter((link) => link.enabled)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  // Dynamically build active social links from Global Contact Sync
  const socialLinks = [
    { key: 'facebook', name: 'Facebook', url: contact.facebook, icon: Facebook },
    { key: 'instagram', name: 'Instagram', url: contact.instagram, icon: Instagram },
    { key: 'youtube', name: 'YouTube', url: contact.youtube, icon: Youtube },
    { key: 'linkedin', name: 'LinkedIn', url: contact.linkedin, icon: Linkedin },
    { key: 'twitter', name: 'Twitter', url: contact.twitter, icon: Twitter },
    { key: 'whatsapp', name: 'WhatsApp', url: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}` : '', icon: MessageCircle },
  ].filter((item) => Boolean(item.url && item.url.trim() !== ''));

  return (
    <footer className="bg-primary text-white pt-20 pb-12 px-6 md:px-16 border-t border-emerald-800 relative">
      <div className="max-w-7xl mx-auto flex flex-col justify-between gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Foundation Info */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              {logo ? (
                <img
                  src={logo}
                  alt={settings.siteName || 'Ma Gayatri Devi Foundation'}
                  className="h-10 sm:h-12 w-auto max-w-[180px] sm:max-w-[220px] object-contain"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-display font-bold text-xl">
                  M
                </div>
              )}
              <span className="font-display text-2xl font-bold text-secondary-fixed">
                {settings.siteName || 'Ma Gayatri Devi Foundation'}
              </span>
            </div>

            <p className="text-emerald-100/80 text-sm leading-relaxed max-w-md">
              {footerSettings.description ||
                settings.siteDescription ||
                'Empowering Nature and Humanity through sustainable action, rural healthcare, quality education, and compassionate community service.'}
            </p>

            {footerSettings.ngoBadge && (
              <div className="flex items-center gap-2 text-xs text-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{footerSettings.ngoBadge}</span>
              </div>
            )}
          </div>

          {/* Quick Links & Governance Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-secondary-fixed mb-1">
                {footerSettings.quickLinksTitle || 'Quick Links'}
              </h4>
              {activeQuickLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.openInNewTab ? '_blank' : '_self'}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="text-sm text-emerald-100/80 hover:text-white hover:translate-x-1 transition-all"
                >
                  {link.title}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-secondary-fixed mb-1">
                {footerSettings.governanceLinksTitle || 'Governance'}
              </h4>
              {activeGovernanceLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.openInNewTab ? '_blank' : '_self'}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="text-sm text-emerald-100/80 hover:text-white hover:translate-x-1 transition-all"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Social Icons */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-secondary-fixed">
              {footerSettings.connectTitle || 'Connect With Us'}
            </h4>
            <p className="text-xs text-emerald-100/80">
              {footerSettings.connectDescription || 'Follow our live ground stories across social media channels.'}
            </p>

            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {socialLinks.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:scale-110 transition-all text-white shadow-sm"
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/60">
          <p>{footerSettings.copyrightText || settings.copyrightText || '© 2026 Ma Gayatri Devi Foundation. All Rights Reserved.'}</p>
          <div className="flex items-center gap-4">
            {footerSettings.enableAttribution !== false && (
              <span className="flex items-center gap-1">
                {footerSettings.attributionPrefix || 'Made by'}{' '}
                <a
                  href={footerSettings.attributionUrl || 'https://manshigroup.in'}
                  target={footerSettings.openAttributionInNewTab !== false ? '_blank' : '_self'}
                  rel={footerSettings.openAttributionInNewTab !== false ? 'noopener noreferrer' : undefined}
                  className="font-bold text-white hover:text-amber-400 hover:underline transition-colors"
                >
                  {footerSettings.attributionName || 'Manshi Group of Services'}
                </a>
              </span>
            )}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
