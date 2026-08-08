export interface HeroSlide {
  id: string | number;
  title: string;
  subtitle: string;
  tagline: string;
  bgImage: string;
  primaryCtaText: string;
  primaryCtaLink?: string;
  secondaryCtaText: string;
  secondaryCtaLink?: string;
  active?: boolean;
  displayOrder?: number;
}

export interface AboutData {
  sectionTag: string;
  title: string;
  description: string;
  mainImage: string;
  secondaryImage: string;
  buttonText: string;
  buttonLink: string;
  experienceYears: string;
  experienceText: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  iconName: string;
  description?: string;
}

export interface ServiceProgram {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  iconName: string;
  image: string;
  category: string;
  beneficiaries: string;
  active?: boolean;
  displayOrder?: number;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  image: string;
  galleryImages?: string[];
  description: string;
  spotsLeft?: number;
  active?: boolean;
  displayOrder?: number;
  status?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category?: string;
  image: string;
  imageUrl?: string;
  location?: string;
  publicId?: string;
  cloudinaryPublicId?: string;
  description?: string;
  caption?: string;
  uploadDate?: string;
  active?: boolean;
  enabled?: boolean;
  displayOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Donations' | 'Volunteering' | 'Transparency';
}

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  category: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  authority: string;
  regNumber: string;
  description: string;
  image: string;
  issueDate?: string;
  validity: string;
  active?: boolean;
  displayOrder?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  description: string;
  photo: string;
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  email?: string;
  phone?: string;
  active?: boolean;
  displayOrder?: number;
}

export interface DonationSettings {
  upiId: string;
  merchantName: string;
  description: string;
  qrCodeUrl?: string;
  confirmationMessage: string;
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  bankAddress: string;
}

export interface DonationSubmission {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  amount: string;
  utrNumber: string;
  message: string;
  status: 'pending' | 'verified';
  createdAt: any;
}

export interface ContactDetails {
  organizationName: string;
  phone: string;
  altPhone: string;
  email: string;
  altEmail: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  googleMapsUrl: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  twitter: string;
  workingHours: string;
}

export interface BrandingSettings {
  logoUrl: string;
  mobileLogoUrl: string;
  faviconUrl: string;
  footerLogoUrl: string;
  loginLogoUrl?: string;
}

export interface WebsiteSettings {
  siteName: string;
  siteDescription: string;
  siteTitle: string;
  metaDescription: string;
  primaryColor: string;
  secondaryColor: string;
  copyrightText: string;
  enableTopBar: boolean;
  enableDonationCTA: boolean;
  enableTestimonials: boolean;
  enablePartners: boolean;
}

export interface SearchResult {
  id: string;
  title: string;
  category: 'Page' | 'Service' | 'Event' | 'Certificate' | 'Team';
  description: string;
  link: string;
}

// ABOUT US PAGE CMS INTERFACES

export interface AboutHeroData {
  badge: string;
  title: string;
  description: string;
  bgImage: string;
  breadcrumbText: string;
}

export interface AboutWhoWeAreData {
  badge: string;
  title: string;
  description: string;
  mainImage: string;
  secondaryImage?: string;
  buttonText: string;
  buttonLink: string;
}

export interface MissionCardItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AboutMissionData {
  title: string;
  description: string;
  cards: MissionCardItem[];
}

export interface AboutVisionData {
  title: string;
  description: string;
  bgImage: string;
}

export interface AboutValueItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AboutStatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  iconName: string;
  displayOrder?: number;
}

export interface AboutJourneyItem {
  id: string;
  title: string;
  description: string;
  date?: string;
  image?: string;
  displayOrder?: number;
}

export interface CommitmentPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AboutWhyWeExistData {
  title: string;
  description: string;
  mainImage: string;
  points: CommitmentPoint[];
}

export interface AboutCTAData {
  title: string;
  description: string;
  bgImage: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

// SERVICES PAGE CMS INTERFACES

export interface ServicesHeroData {
  badge: string;
  title: string;
  description: string;
  bgImage: string;
  breadcrumbText: string;
}

export interface ServicesIntroData {
  badge: string;
  title: string;
  description: string;
  secondaryDescription?: string;
  mainImage: string;
  buttonText: string;
  buttonLink: string;
}

export interface ServicesItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: string;
  image: string;
  whyItMatters?: string;
  howWeHelp?: string;
  buttonText?: string;
  buttonLink?: string;
  displayOrder?: number;
  active?: boolean;
}

export interface ServicesImpactItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  iconName: string;
  displayOrder?: number;
}

export interface ServicesProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
  displayOrder?: number;
}

export interface ServicesCommitmentData {
  title: string;
  description: string;
  bgImage: string;
  points: CommitmentPoint[];
}

export interface ServicesCTAData {
  title: string;
  description: string;
  bgImage: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

// EVENTS PAGE CMS INTERFACES

export interface EventsHeroData {
  badge: string;
  title: string;
  description: string;
  bgImage: string;
  breadcrumbText: string;
}

export interface EventsIntroData {
  badge: string;
  title: string;
  description: string;
  secondaryDescription?: string;
  mainImage: string;
  buttonText: string;
  buttonLink: string;
}

export interface EventDetailItem {
  id: string;
  title: string;
  slug?: string;
  shortDescription?: string;
  description: string;
  category: string;
  author?: string;
  date: string;
  image: string;
  galleryImages?: string[];
  location?: string;
  externalLink?: string;
  buttonText?: string;
  displayOrder?: number;
  active?: boolean;
  status?: 'Published' | 'Draft';
  createdAt?: string;
  updatedAt?: string;
}

export interface EventCategoryItem {
  id: string;
  name: string;
  description?: string;
  iconName?: string;
  image?: string;
  displayOrder?: number;
  active?: boolean;
}

export interface EventsCTAData {
  title: string;
  description: string;
  bgImage: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

// DONATE PAGE CMS INTERFACES

export interface DonateHeroData {
  badge: string;
  title: string;
  description: string;
  bgImage: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface DonateSupportPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
  active?: boolean;
  displayOrder?: number;
}

export interface DonateWhySupportData {
  badge: string;
  title: string;
  description: string;
  mainImage: string;
  points: DonateSupportPoint[];
}

export interface DonateUPISettings {
  upiId: string;
  merchantName: string;
  description: string;
  enabled?: boolean;
}

export interface DonateInstructionStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
  active?: boolean;
  displayOrder?: number;
}

export interface DonateInstructionsData {
  title: string;
  steps: DonateInstructionStep[];
}

export interface DonateConfirmationConfig {
  enabled: boolean;
  title: string;
  description: string;
  successMessage: string;
  allowScreenshot: boolean;
}

export interface DonateTrustPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface DonateTrustData {
  title: string;
  description: string;
  points: DonateTrustPoint[];
}

export interface DonateCTAData {
  title: string;
  description: string;
  bgImage: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface DonationSubmissionItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  amount: number | string;
  transactionId: string;
  donationDate: string;
  message?: string;
  screenshotUrl?: string;
  screenshotPublicId?: string;
  confirmation: boolean;
  status: 'Pending' | 'Reviewed' | 'Verified' | 'Rejected';
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'Read' | 'Replied' | 'Closed';
  createdAt: string;
  updatedAt: string;
}

export interface FooterLinkItem {
  id: string;
  title: string;
  url: string;
  openInNewTab: boolean;
  enabled: boolean;
  displayOrder: number;
}

export interface FooterSettings {
  description: string;
  ngoBadge: string;
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  governanceLinksTitle: string;
  governanceLinks: FooterLinkItem[];
  connectTitle: string;
  connectDescription: string;
  copyrightText: string;
  attributionPrefix: string;
  attributionName: string;
  attributionUrl: string;
  openAttributionInNewTab: boolean;
  enableAttribution: boolean;
}

export interface AboutTeamSettings {
  teamSource: 'page' | 'global';
  title: string;
  badge: string;
  description: string;
}

export interface MediaItem {
  id: string;
  secureUrl: string;
  cloudinaryPublicId: string;
  fileName: string;
  format?: string;
  bytes?: number;
  width?: number;
  height?: number;
  folder?: string;
  category?: 'all' | 'hero' | 'gallery' | 'team' | 'certificates' | 'events' | 'services' | 'branding' | 'general' | string;
  createdAt?: string;
  updatedAt?: string;
  uploadedBy?: string;
}



