import { db } from './firebase';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  writeBatch
} from 'firebase/firestore';

export const initialHeroSlides = [
  {
    id: 'hero-1',
    title: 'Together We Can Build A Better Tomorrow',
    subtitle: 'Fostering education, healthcare, and sustainable communities to uplift lives and protect our environment.',
    tagline: 'Empowering Nature & Humanity',
    bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=75&w=1200&auto=format&fit=crop',
    primaryCtaText: 'Donate Now',
    primaryCtaLink: '#donation',
    secondaryCtaText: 'Discover More',
    secondaryCtaLink: '#about',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'hero-2',
    title: 'Nurturing Green Earth for Future Generations',
    subtitle: 'Driving massive afforestation drives, watershed management, and eco-friendly rural development.',
    tagline: 'Environmental Stewardship',
    bgImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=75&w=1200&auto=format&fit=crop',
    primaryCtaText: 'Support Green Earth',
    primaryCtaLink: '#donation',
    secondaryCtaText: 'Our Green Projects',
    secondaryCtaLink: '#services',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'hero-3',
    title: 'Bringing Essential Health Services To Every Village',
    subtitle: 'Providing free medical checkups, essential medicines, and maternal care in remote under-served regions.',
    tagline: 'Healthcare & Well-being',
    bgImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=75&w=1200&auto=format&fit=crop',
    primaryCtaText: 'Support Health Camp',
    primaryCtaLink: '#donation',
    secondaryCtaText: 'Health Initiatives',
    secondaryCtaLink: '#services',
    active: true,
    displayOrder: 3,
  },
  {
    id: 'hero-4',
    title: 'Lighting The Path Of Knowledge For Every Child',
    subtitle: 'Equipping rural schools with modern digital tools, scholarships, and comprehensive learning kits.',
    tagline: 'Quality Rural Education',
    bgImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=75&w=1200&auto=format&fit=crop',
    primaryCtaText: 'Sponsor A Student',
    primaryCtaLink: '#donation',
    secondaryCtaText: 'Education Impact',
    secondaryCtaLink: '#services',
    active: true,
    displayOrder: 4,
  },
];

export const initialAboutData = {
  sectionTag: 'WHO WE ARE',
  title: 'Dedicated To Uplifting Lives & Healing Mother Nature',
  description: 'Ma Gayatri Devi Foundation is a non-profit organization built on the core values of compassion, environmental integrity, and human dignity. We work tirelessly to eliminate rural poverty, expand educational horizons, and restore ecological balance.',
  mainImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=75&w=900&auto=format&fit=crop',
  secondaryImage: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=75&w=600&auto=format&fit=crop',
  buttonText: 'Read Our Story',
  buttonLink: '#mission',
  experienceYears: '12+ Years',
  experienceText: 'Of Groundwork & Trust',
};

export const initialServices = [
  {
    id: 'srv-1',
    title: 'Rural Education & Digital Literacy',
    description: 'Empowering children with modern digital tools, free books, computer labs, and stem learning kits.',
    fullDescription: 'Our educational programs equip remote village schools with solar-powered computer labs, digital learning devices, free textbooks, and teacher training to ensure equal opportunities for every child.',
    iconName: 'BookOpen',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop',
    category: 'Education',
    beneficiaries: '5,000+ Students',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'srv-2',
    title: 'Mobile Medical Camps & Healthcare',
    description: 'Providing free health checkups, medicines, and specialized diagnostic care to remote villages.',
    fullDescription: 'Mobile health vans equipped with diagnostic machinery and specialist doctors travel to remote tribal districts weekly, providing preventive checkups, free prescriptions, and emergency transport.',
    iconName: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    category: 'Healthcare',
    beneficiaries: '12,000+ Patients',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'srv-3',
    title: 'Forest Restoration & Afforestation',
    description: 'Planting native saplings, restoring degraded forest patches, and conserving water bodies.',
    fullDescription: 'Partnering with local village panchayats to plant over 100,000 native tree saplings annually, restoring degraded forest patches and implementing rainwater harvesting systems.',
    iconName: 'Trees',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
    category: 'Environment',
    beneficiaries: '100K+ Trees Planted',
    active: true,
    displayOrder: 3,
  },
  {
    id: 'srv-4',
    title: 'Women Livelihood & Self-Help Groups',
    description: 'Skill development training in tailoring, organic farming, and cottage industry products.',
    fullDescription: 'Establishing women self-help micro-enterprises in rural sectors, offering certified training in textile tailoring, handicraft production, and organic crop farming.',
    iconName: 'Users',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
    category: 'Community',
    beneficiaries: '3,200+ Women Empowered',
    active: true,
    displayOrder: 4,
  },
];

export const initialEvents = [
  {
    id: 'evt-1',
    title: 'Monsoon Mega Afforestation Drive 2026',
    date: 'August 24, 2026',
    location: 'Ranchi Forest Corridor, Jharkhand',
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
    description: 'Join over 500 ground volunteers as we plant 10,000 native saplings to restore local biodiversity and prevent soil erosion.',
    spotsLeft: 45,
    active: true,
    displayOrder: 1,
    status: 'Upcoming',
  },
  {
    id: 'evt-2',
    title: 'Free Multispecialty Health & Eye Camp',
    date: 'September 12, 2026',
    location: 'Sonbhadra Rural Center, Uttar Pradesh',
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    description: 'Free medical consultations, cataract eye screenings, blood tests, and distribution of prescription glasses for villagers.',
    spotsLeft: 120,
    active: true,
    displayOrder: 2,
    status: 'Upcoming',
  },
];

export const initialGallery = [
  {
    id: 'gal-1',
    title: 'Rural Smart Classroom Inauguration',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop',
    description: 'Opening of modern solar-powered computer lab in Sonbhadra.',
    uploadDate: '2026-07-15',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'gal-2',
    title: 'Community Sapling Plantation Drive',
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
    description: 'Volunteers and school children planting native trees.',
    uploadDate: '2026-07-20',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'gal-3',
    title: 'Free Mobile Health Van Screening',
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    description: 'Mobile health checkup camp for rural senior citizens.',
    uploadDate: '2026-07-28',
    active: true,
    displayOrder: 3,
  },
];

export const initialCertificates = [
  {
    id: 'cert-1',
    title: '80G Tax Exemption Certificate',
    authority: 'Income Tax Department, Government of India',
    regNumber: 'AAATM1234F20231',
    description: 'Grants 50% tax exemption deduction to donors under Section 80G of the Indian Income Tax Act.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop',
    issueDate: '2023-04-10',
    validity: 'Perpetual',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'cert-2',
    title: '12A Non-Profit Registration',
    authority: 'Income Tax Department, Government of India',
    regNumber: 'AAATM1234FE20220',
    description: 'Official tax exemption certification for charitable non-profit organizations.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop',
    issueDate: '2022-03-15',
    validity: 'Perpetual',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'cert-3',
    title: 'NGO Darpan NITI Aayog Registration',
    authority: 'NITI Aayog, Government of India',
    regNumber: 'DL/2022/0315487',
    description: 'Official government portal recognition for transparent NGO governance and partnership eligibility.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop',
    issueDate: '2022-08-01',
    validity: 'Active',
    active: true,
    displayOrder: 3,
  },
];

export const initialTeam = [
  {
    id: 'team-1',
    name: 'Dr. Ananya Sharma',
    position: 'Founder & Managing Trustee',
    description: 'Environmental scientist with 15+ years of experience leading grassroots ecological restoration and community healthcare projects.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    email: 'ananya@magayatridevifoundation.org',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    active: true,
    displayOrder: 1,
  },
  {
    id: 'team-2',
    name: 'Rajeshkumar Patel',
    position: 'Director of Field Operations',
    description: 'Spearheads logistics across 50+ district chapters, managing volunteer networks and emergency relief mobilization.',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
    email: 'rajesh@magayatridevifoundation.org',
    linkedin: 'https://linkedin.com',
    active: true,
    displayOrder: 2,
  },
  {
    id: 'team-3',
    name: 'Priya Mukherjee',
    position: 'Head of Rural Education & Youth Affairs',
    description: 'Passionate educator focusing on modernizing rural schools with digital literacy programs and STEM kits.',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop',
    email: 'priya@magayatridevifoundation.org',
    linkedin: 'https://linkedin.com',
    active: true,
    displayOrder: 3,
  },
];

export const initialDonationSettings = {
  upiId: 'magayatridevi@upi',
  merchantName: 'Ma Gayatri Devi Foundation',
  description: 'Donate directly via UPI or Bank Transfer, and confirm your transaction details below to receive your 80G tax receipt.',
  confirmationMessage: 'Thank you for your contribution. We have logged your transaction UTR details. Our team will verify and dispatch your 80G Tax Exemption receipt shortly.',
  bankName: 'State Bank of India',
  accountHolder: 'Ma Gayatri Devi Foundation',
  accountNumber: '394857102948',
  ifscCode: 'SBIN0001234',
  bankAddress: 'Main Branch, Civic Center, New Delhi - 110001',
};

export const initialContactDetails = {
  organizationName: 'Ma Gayatri Devi Foundation',
  phone: '+91 98765 43210',
  altPhone: '+91 11 2345 6789',
  email: 'info@magayatridevifoundation.org',
  altEmail: 'donations@magayatridevifoundation.org',
  address: 'Ma Gayatri Devi Foundation, Sector 4, Civic Center',
  city: 'New Delhi',
  state: 'Delhi',
  pinCode: '110001',
  googleMapsUrl: 'https://maps.google.com',
  whatsapp: '+91 98765 43210',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
};

export const initialBranding = {
  logoUrl: '',
  mobileLogoUrl: '',
  faviconUrl: '/favicon.svg',
  footerLogoUrl: '',
  loginLogoUrl: '',
};

export const initialWebsiteSettings = {
  siteName: 'Ma Gayatri Devi Foundation',
  siteDescription: 'Empowering Nature & Humanity through education, healthcare, and environmental restoration.',
  siteTitle: 'Ma Gayatri Devi Foundation | Empowering Nature & Humanity',
  metaDescription: 'Fostering education, healthcare, and sustainable communities to uplift lives and protect our environment.',
  primaryColor: '#005131',
  secondaryColor: '#FF8A00',
  copyrightText: '© 2026 Ma Gayatri Devi Foundation. All Rights Reserved.',
  enableTopBar: true,
  enableDonationCTA: true,
  enableTestimonials: true,
  enablePartners: true,
};

export const initialFooterSettings = {
  description: 'Empowering Nature and Humanity through sustainable action, rural healthcare, quality education, and compassionate community service.',
  ngoBadge: 'Registered Govt. NGO under Sec 80G & 12A',
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { id: 'fl-1', title: 'About Us', url: '/about', openInNewTab: false, enabled: true, displayOrder: 1 },
    { id: 'fl-2', title: 'Our Services', url: '/services', openInNewTab: false, enabled: true, displayOrder: 2 },
    { id: 'fl-3', title: 'Events', url: '/events', openInNewTab: false, enabled: true, displayOrder: 3 },
    { id: 'fl-4', title: 'Gallery', url: '/gallery', openInNewTab: false, enabled: true, displayOrder: 4 },
    { id: 'fl-5', title: 'Donate', url: '/donate', openInNewTab: false, enabled: true, displayOrder: 5 },
  ],
  governanceLinksTitle: 'Governance',
  governanceLinks: [
    { id: 'gl-1', title: 'Contact Us', url: '/contact', openInNewTab: false, enabled: true, displayOrder: 1 },
    { id: 'gl-2', title: '80G Tax Receipt', url: '/donate', openInNewTab: false, enabled: true, displayOrder: 2 },
    { id: 'gl-3', title: 'Transparency', url: '/about', openInNewTab: false, enabled: true, displayOrder: 3 },
    { id: 'gl-4', title: 'Terms & Privacy', url: '/about', openInNewTab: false, enabled: true, displayOrder: 4 },
  ],
  connectTitle: 'Connect With Us',
  connectDescription: 'Follow our live ground stories across social media channels.',
  copyrightText: '© 2026 Ma Gayatri Devi Foundation. All Rights Reserved.',
  attributionPrefix: 'Made by',
  attributionName: 'Manshi Group of Services',
  attributionUrl: 'https://manshigroup.in',
  openAttributionInNewTab: true,
  enableAttribution: true,
};

export const initialAboutHero = {
  badge: 'ABOUT US',
  title: 'Together For A Better Tomorrow',
  description: 'Learn about Ma Gayatri Devi Foundation, our journey, our people and our commitment towards creating positive social change.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  breadcrumbText: 'Home / About Us',
};

export const initialAboutWhoWeAre = {
  badge: 'WHO WE ARE',
  title: 'Ma Gayatri Devi Foundation',
  description: 'Our Trust Ma Gayatri Devi Foundation is registered under the Societies Registration Act, 1860.\n\nWe believe that no government or any one person can develop a country alone. Every citizen should contribute positively towards building a stronger and better nation.\n\nDuring the COVID-19 pandemic, our Trust worked tirelessly to support vulnerable communities. As the virus spread across India and affected countless lives, we focused on helping those who needed support the most.\n\nOur efforts included supporting healthcare facilities, spreading awareness, and providing essential supplies such as medicines, hygiene kits and PPE. We believe that without the right support, India\'s most vulnerable communities can continue to be affected the hardest.',
  mainImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop',
  secondaryImage: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=600&auto=format&fit=crop',
  buttonText: 'Read More / Our Mission',
  buttonLink: '#mission',
};

export const initialAboutMission = {
  title: 'Our Mission',
  description: 'Our mission is to serve communities with compassion, responsibility and dedication by supporting healthcare, education, humanitarian assistance and community development.',
  cards: [
    {
      id: 'm1',
      title: 'Healthcare Support',
      description: 'Providing essential medical care, diagnostic camps, and medicine kits to under-served rural families.',
      iconName: 'Stethoscope',
    },
    {
      id: 'm2',
      title: 'Education & Awareness',
      description: 'Empowering children with digital learning tools, books, and scholarship programs for equal opportunity.',
      iconName: 'GraduationCap',
    },
    {
      id: 'm3',
      title: 'Humanitarian Assistance',
      description: 'Delivering emergency relief supplies, food rations, and disaster rehabilitation to vulnerable hamlets.',
      iconName: 'HeartHandshake',
    },
    {
      id: 'm4',
      title: 'Community Development',
      description: 'Fostering village self-reliance through sustainable tree plantation drives and local livelihood support.',
      iconName: 'Users',
    },
  ],
};

export const initialAboutVision = {
  title: 'Our Vision',
  description: 'To build a stronger, healthier and more inclusive society where every individual has the opportunity to live with dignity, hope and equal opportunities.',
  bgImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?q=80&w=1600&auto=format&fit=crop',
};

export const initialAboutValues = [
  {
    id: 'val-1',
    title: 'Compassion',
    description: 'We believe every person deserves care, dignity and support.',
    iconName: 'Heart',
  },
  {
    id: 'val-2',
    title: 'Integrity',
    description: 'We work with honesty, accountability and responsibility.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'val-3',
    title: 'Transparency',
    description: 'We believe trust is built through openness and responsible action.',
    iconName: 'Eye',
  },
  {
    id: 'val-4',
    title: 'Community',
    description: 'Real change happens when communities work together.',
    iconName: 'Users',
  },
  {
    id: 'val-5',
    title: 'Responsibility',
    description: 'Every citizen has a role in building a better society.',
    iconName: 'CheckCircle',
  },
];

export const initialAboutStats = [
  {
    id: 'stat-1',
    value: 4,
    suffix: '+',
    label: 'Years of Service',
    iconName: 'Calendar',
    displayOrder: 1,
  },
  {
    id: 'stat-2',
    value: 64,
    suffix: '+',
    label: 'Events & Initiatives',
    iconName: 'Award',
    displayOrder: 2,
  },
  {
    id: 'stat-3',
    value: 1754,
    suffix: '+',
    label: 'People Reached',
    iconName: 'Users',
    displayOrder: 3,
  },
  {
    id: 'stat-4',
    value: 17,
    suffix: '',
    label: 'Awards & Recognitions',
    iconName: 'Trophy',
    displayOrder: 4,
  },
];

export const initialAboutJourney = [
  {
    id: 'j1',
    title: 'Foundation Established',
    description: 'Formally registered under the Societies Registration Act, 1860 with a vision for grassroots community action.',
    date: '2020',
    displayOrder: 1,
  },
  {
    id: 'j2',
    title: 'Community Support',
    description: 'Initiated local rural development programs and tree plantation drives across hamlets.',
    date: '2021',
    displayOrder: 2,
  },
  {
    id: 'j3',
    title: 'COVID-19 Relief',
    description: 'Worked round-the-clock distributing hygiene kits, PPE, and medical supplies to vulnerable families during the pandemic.',
    date: '2021 - 2022',
    displayOrder: 3,
  },
  {
    id: 'j4',
    title: 'Healthcare & Awareness Initiatives',
    description: 'Expanded free medical diagnostic camps and preventive health awareness across rural districts.',
    date: '2023',
    displayOrder: 4,
  },
  {
    id: 'j5',
    title: 'Expanding Community Outreach',
    description: 'Partnered with corporate CSR bodies and local panchayats to scale digital education labs.',
    date: '2024 - 2025',
    displayOrder: 5,
  },
  {
    id: 'j6',
    title: 'Current Mission',
    description: 'Driving comprehensive social development across 50+ district hubs with 1500+ active ground volunteers.',
    date: 'Present',
    displayOrder: 6,
  },
];

export const initialAboutTeamSettings = {
  teamSource: 'page' as const,
  title: 'Our Team',
  badge: 'LEADERSHIP & TRUSTEES',
  description: 'Meet the dedicated people working together to serve communities and create positive change.',
};

export const initialAboutTeam = [
  {
    id: 'tm-1',
    name: 'Dhananjay Kumar Singh',
    position: 'Vice President',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    description: 'Leading strategic partnerships and ground operations across rural hubs.',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'tm-2',
    name: 'Jitendra Kumar Singh',
    position: 'Media In-Charge',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    description: 'Overseeing public relations, media communications, and field documentation.',
    displayOrder: 2,
    active: true,
  },
  {
    id: 'tm-3',
    name: 'Rajeev Kumar Singh',
    position: 'Advisor',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
    description: 'Guiding legal compliance, policy formulation, and long-term vision.',
    displayOrder: 3,
    active: true,
  },
  {
    id: 'tm-4',
    name: 'Santosh Kumar Singh',
    position: 'Minister',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
    description: 'Coordinating government relations and institutional welfare schemes.',
    displayOrder: 4,
    active: true,
  },
  {
    id: 'tm-5',
    name: 'Ashutosh Pratap Singh',
    position: 'Secretary',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop',
    description: 'Managing administrative affairs, financial compliance, and foundation records.',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'tm-6',
    name: 'Anjani Kumar Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop',
    description: 'Driving village level health checkup logistics and volunteer mobilization.',
    displayOrder: 6,
    active: true,
  },
  {
    id: 'tm-7',
    name: 'Sanjay Kumar Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    description: 'Supervising afforestation drives and green initiative field teams.',
    displayOrder: 7,
    active: true,
  },
  {
    id: 'tm-8',
    name: 'Reena Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    description: 'Directing women empowerment self-help groups and education drives.',
    displayOrder: 8,
    active: true,
  },
  {
    id: 'tm-9',
    name: 'Swati Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop',
    description: 'Managing student learning kits distribution and digital literacy programs.',
    displayOrder: 9,
    active: true,
  },
  {
    id: 'tm-10',
    name: 'Aditi Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400&auto=format&fit=crop',
    description: 'Coordinating youth volunteer activities and social awareness campaigns.',
    displayOrder: 10,
    active: true,
  },
  {
    id: 'tm-11',
    name: 'Sangeeta Singh',
    position: 'Member',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    description: 'Leading maternal care outreach and child nutrition initiatives.',
    displayOrder: 11,
    active: true,
  },
];

export const initialAboutWhyWeExist = {
  title: 'Why We Exist',
  description: 'We believe meaningful change begins when people come together. Governments, organizations and individuals all have a role to play in creating a better society. Our commitment is to stand with vulnerable communities and contribute wherever our support can make a difference.',
  mainImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop',
  points: [
    {
      id: 'p1',
      title: 'Serve With Compassion',
      description: 'Reaching marginalized hamlets with empathy, dignity, and human care.',
      iconName: 'Heart',
    },
    {
      id: 'p2',
      title: 'Support Those In Need',
      description: 'Providing swift medical aid, relief kits, and educational supplies to underprivileged families.',
      iconName: 'HandHeart',
    },
    {
      id: 'p3',
      title: 'Create Sustainable Impact',
      description: 'Building long-term self-reliance through green afforestation and digital education.',
      iconName: 'Sprout',
    },
  ],
};

export const initialAboutCTA = {
  title: 'Be A Part Of The Change',
  description: 'Whether you choose to donate, volunteer or simply spread awareness, your support can help us continue our mission.',
  bgImage: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1600&auto=format&fit=crop',
  primaryBtnText: 'Donate Now',
  primaryBtnLink: '#donation',
  secondaryBtnText: 'Contact Us',
  secondaryBtnLink: '#contact',
};

// SERVICES PAGE CMS SEED DATA

export const initialServicesHero = {
  badge: 'OUR SERVICES',
  title: 'Creating Change Through Action',
  description: 'From nutritious food and education to healthcare, skill development and shelter support, Ma Gayatri Devi Foundation works to create meaningful opportunities and a better quality of life for vulnerable communities.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  breadcrumbText: 'Home / Our Services',
};

export const initialServicesIntro = {
  badge: 'WHAT WE DO',
  title: 'Serving Communities With Compassion',
  description: "At Ma Gayatri Devi Foundation, we believe that meaningful change begins with understanding people's needs and standing beside them. Our initiatives focus on supporting women, children, homeless people and vulnerable communities through essential services, education, healthcare and opportunities for growth.",
  secondaryDescription: "Our goal is not only to provide immediate support but also to help people build healthier, more confident and independent lives.",
  mainImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop',
  buttonText: 'Learn More About Us',
  buttonLink: '/about',
};

export const initialServicesList = [
  {
    id: 'svc-food',
    title: 'Healthy Food',
    shortDescription: 'We raise funds through various channels to provide underprivileged women and children with nutritious food that supports their daily health and vitality.',
    description: 'We at Ma Gayatri Devi Foundation raise funds through various channels to provide poor children and women with nutritious food that helps them stay active, healthy, and energized throughout the day.',
    iconName: 'Apple',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'Proper nutrition is the cornerstone of physical growth, cognitive development, and immunity for growing children and vulnerable women.',
    howWeHelp: 'We organize daily food distribution drives, supply balanced ration kits, and support school meal programs in underprivileged communities.',
    buttonText: 'Support Food Drive',
    buttonLink: '/#donation',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'svc-education',
    title: 'Education',
    shortDescription: 'Supporting education for women and children to help them gain knowledge, understand their rights, and build a brighter future.',
    description: 'The motive of Ma Gayatri Devi Foundation is to support education for women and children, helping them gain knowledge, understand their rights and build a stronger future for themselves and their communities.',
    iconName: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'Education unlocks potential, breaks cycles of poverty, and empowers women and children to lead independent lives.',
    howWeHelp: 'We provide free books, learning kits, digital tools, and evening tutoring sessions in under-served rural areas.',
    buttonText: 'Sponsor Education',
    buttonLink: '/#donation',
    displayOrder: 2,
    active: true,
  },
  {
    id: 'svc-skill',
    title: 'Skill Development',
    shortDescription: 'Providing opportunities to learn practical and creative vocational skills like tailoring, arts, designing, cooking, and yoga.',
    description: 'Along with education, Ma Gayatri Devi Foundation provides opportunities to learn practical and creative skills such as dancing, singing, arts and crafts, designing, gardening, cooking, stitching, yoga and mehndi.',
    iconName: 'Lightbulb',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'Vocational skills empower individuals—especially women—to generate income, foster self-reliance, and boost self-confidence.',
    howWeHelp: 'We run community workshops for stitching, arts, computer literacy, and handicraft creation with certification.',
    buttonText: 'Support Skill Center',
    buttonLink: '/#donation',
    displayOrder: 3,
    active: true,
  },
  {
    id: 'svc-medical',
    title: 'Medical Facilities',
    shortDescription: 'Delivering medical support and essential healthcare facilities so women and children can stay healthy and pursue their aspirations.',
    description: 'Ma Gayatri Devi Foundation works to provide medical support and essential healthcare facilities to women and children so they can stay healthy and continue working towards their dreams and aspirations.',
    iconName: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'Accessible healthcare prevents treatable illnesses and ensures every individual lives with vitality and peace of mind.',
    howWeHelp: 'We conduct free health checkup camps, distribute essential medicines, provide hygiene kits, and assist in critical medical treatments.',
    buttonText: 'Fund Medical Camp',
    buttonLink: '/#donation',
    displayOrder: 4,
    active: true,
  },
  {
    id: 'svc-homeless',
    title: 'Help For Homeless People',
    shortDescription: 'Providing essential relief, encouragement, and skill-building opportunities to help homeless individuals rebuild their lives.',
    description: 'Ma Gayatri Devi Foundation provides support to homeless people and encourages them to make use of their skills and time through suitable work and opportunities.',
    iconName: 'HeartHandshake',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'Compassion and dignified support enable homeless individuals to regain confidence and re-integrate into community life.',
    howWeHelp: 'We distribute blankets, warm clothes, daily meals, and connect individuals with local vocational employment drives.',
    buttonText: 'Support Relief Drive',
    buttonLink: '/#donation',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'svc-homes',
    title: 'Building Homes',
    shortDescription: 'Initiatives to support homeless and poor families by helping provide safe shelter protecting them from harsh environmental conditions.',
    description: 'Ma Gayatri Devi Foundation has taken initiatives to support homeless and poor families by helping provide safe homes that offer protection from harsh winters, hot summers and difficult living conditions.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop',
    whyItMatters: 'A safe home provides security, privacy, and protection from severe weather, forming the foundation of family well-being.',
    howWeHelp: 'We assist in home repair, supply shelter building materials, and construct basic weather-resistant living spaces.',
    buttonText: 'Help Build A Home',
    buttonLink: '/#donation',
    displayOrder: 6,
    active: true,
  },
];

export const initialServicesImpact = [
  { id: 'simp-1', value: 4, suffix: '+', label: 'Years of Service', iconName: 'Calendar', displayOrder: 1 },
  { id: 'simp-2', value: 64, suffix: '+', label: 'Events & Initiatives', iconName: 'Award', displayOrder: 2 },
  { id: 'simp-3', value: 1754, suffix: '+', label: 'People Reached', iconName: 'Users', displayOrder: 3 },
  { id: 'simp-4', value: 17, suffix: '', label: 'Awards & Recognitions', iconName: 'Trophy', displayOrder: 4 },
];

export const initialServicesProcess = [
  {
    id: 'prc-1',
    stepNumber: '01',
    title: 'Identify Needs',
    description: 'We listen to communities and understand the challenges they face.',
    iconName: 'Search',
    displayOrder: 1,
  },
  {
    id: 'prc-2',
    stepNumber: '02',
    title: 'Mobilize Resources',
    description: 'We bring together people, donations, volunteers and resources.',
    iconName: 'Users',
    displayOrder: 2,
  },
  {
    id: 'prc-3',
    stepNumber: '03',
    title: 'Deliver Support',
    description: 'We provide practical support through our various initiatives.',
    iconName: 'Gift',
    displayOrder: 3,
  },
  {
    id: 'prc-4',
    stepNumber: '04',
    title: 'Create Impact',
    description: 'We work towards sustainable improvement in people\'s lives.',
    iconName: 'TrendingUp',
    displayOrder: 4,
  },
];

export const initialServicesCommitment = {
  title: 'Our Commitment',
  description: 'We are committed to serving communities with compassion, responsibility and dedication. Through our initiatives, we strive to make essential support accessible to those who need it most and create opportunities for a healthier and more secure future.',
  bgImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?q=80&w=1600&auto=format&fit=crop',
  points: [
    {
      id: 'scp-1',
      title: 'Compassionate Service',
      description: 'Serving every individual with empathy, dignity, and active care.',
      iconName: 'Heart',
    },
    {
      id: 'scp-2',
      title: 'Inclusive Opportunities',
      description: 'Ensuring women, children, and vulnerable groups receive equal access to growth.',
      iconName: 'Users',
    },
    {
      id: 'scp-3',
      title: 'Community Impact',
      description: 'Fostering long-term, sustainable improvement in quality of life.',
      iconName: 'Sprout',
    },
  ],
};

export const initialServicesCTA = {
  title: 'Together, We Can Make A Difference',
  description: 'Your support can help us continue providing food, education, healthcare, skills and shelter support to people who need it most.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  primaryBtnText: 'Donate Now',
  primaryBtnLink: '/#donation',
  secondaryBtnText: 'Contact Us',
  secondaryBtnLink: '/#contact',
};

// EVENTS PAGE CMS SEED DATA

export const initialEventsHero = {
  badge: 'OUR EVENTS',
  title: 'Making A Difference, One Event At A Time',
  description: 'From community support and food distribution to environmental initiatives and care for vulnerable people, our events bring people together to create meaningful social impact.',
  bgImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1600&auto=format&fit=crop',
  breadcrumbText: 'Home / Events',
};

export const initialEventsIntro = {
  badge: 'OUR ACTIVITIES',
  title: 'Turning Compassion Into Action',
  description: 'At Ma Gayatri Devi Foundation, our events are opportunities to connect with communities, understand their needs and take meaningful action. Every initiative is designed to spread care, awareness and support where it is needed most.',
  secondaryDescription: 'Whether it is supporting children, caring for animals, protecting the environment or bringing joy to elderly people, we believe every positive action can create a lasting impact.',
  mainImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop',
  buttonText: 'About Our Foundation',
  buttonLink: '/about',
};

export const initialEventsPageList = [
  {
    id: 'evt-hanuman-janmotsav',
    title: 'Food Distribution For Orphan Children On Hanuman Janmotsav',
    slug: 'food-distribution-hanuman-janmotsav',
    shortDescription: 'On the occasion of Hanuman Janmotsav, food was distributed among orphan children as an initiative to spread care, compassion and happiness.',
    description: 'On the occasion of Hanuman Janmotsav, food was distributed among orphan children as an initiative to spread care, compassion and happiness. Ma Gayatri Devi Foundation organized this special drive to ensure nutritional meals and warm support for children.',
    category: 'Food Distribution',
    author: 'Admin',
    date: 'April 16, 2022',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop',
    location: 'Community Center, Ranchi',
    buttonText: 'Read More',
    displayOrder: 1,
    active: true,
    status: 'Published' as const,
  },
  {
    id: 'evt-tree-plantation',
    title: 'Tree Plantation For A Greener Future',
    slug: 'tree-plantation-greener-future',
    shortDescription: 'Ma Gayatri Devi Foundation is planting trees to promote environmental conservation and contribute towards a greener and healthier future.',
    description: 'Ma Gayatri Devi Foundation is planting trees to promote environmental conservation and contribute towards a greener and healthier future. Through this initiative, community members and volunteers come together to expand green cover.',
    category: 'Environment',
    author: 'Admin',
    date: 'December 25, 2021',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop',
    location: 'Green Belt Sector, Ranchi',
    buttonText: 'Read More',
    displayOrder: 2,
    active: true,
    status: 'Published' as const,
  },
  {
    id: 'evt-feeding-cows',
    title: 'Feeding Cows With Compassion',
    slug: 'feeding-cows-with-compassion',
    shortDescription: 'Ma Gayatri Devi Foundation is feeding cows as a gesture of compassion and community service.',
    description: 'Ma Gayatri Devi Foundation is feeding cows as a gesture of compassion and community service. Protecting and nurturing animals is an integral part of our foundation\'s holistic mission.',
    category: 'Animal Welfare',
    author: 'Admin',
    date: 'November 14, 2021',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=1000&auto=format&fit=crop',
    location: 'Gaushala Shelter, Jharkhand',
    buttonText: 'Read More',
    displayOrder: 3,
    active: true,
    status: 'Published' as const,
  },
  {
    id: 'evt-old-age-home',
    title: 'Celebrating A Birthday At An Old Age Home',
    slug: 'celebrating-birthday-old-age-home',
    shortDescription: 'Ma Gayatri Devi Foundation celebrated a birthday at an old age home, spreading joy, care and companionship among elderly people.',
    description: 'Ma Gayatri Devi Foundation celebrated a birthday at an old age home, spreading joy, care and companionship among elderly people. Spending quality time with senior citizens brings immense warmth and happiness.',
    category: 'Elderly Care',
    author: 'Admin',
    date: 'November 20, 2025',
    image: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=1000&auto=format&fit=crop',
    location: 'Senior Care Home, Ranchi',
    buttonText: 'Read More',
    displayOrder: 4,
    active: true,
    status: 'Published' as const,
  },
];

export const initialEventCategories = [
  { id: 'cat-food', name: 'Food Distribution', description: 'Providing meals and ration kits to underprivileged children and families.', iconName: 'Apple', displayOrder: 1, active: true },
  { id: 'cat-env', name: 'Environment', description: 'Tree plantations, forest restoration, and clean-up drives.', iconName: 'Trees', displayOrder: 2, active: true },
  { id: 'cat-animal', name: 'Animal Welfare', description: 'Feeding cows, stray animals, and promoting animal care.', iconName: 'HeartHandshake', displayOrder: 3, active: true },
  { id: 'cat-elderly', name: 'Elderly Care', description: 'Companionship, health care, and support at old age homes.', iconName: 'Users', displayOrder: 4, active: true },
  { id: 'cat-edu', name: 'Education', description: 'School drives, book distribution, and learning support.', iconName: 'GraduationCap', displayOrder: 5, active: true },
  { id: 'cat-health', name: 'Healthcare', description: 'Medical camps, free checkups, and hygiene kit drives.', iconName: 'HeartPulse', displayOrder: 6, active: true },
];

export const initialEventsCTA = {
  title: 'Be A Part Of Our Next Initiative',
  description: 'Your time, support and participation can help us reach more people and create greater impact in our communities.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  primaryBtnText: 'Donate Now',
  primaryBtnLink: '/#donation',
  secondaryBtnText: 'Contact Us',
  secondaryBtnLink: '/#contact',
};

// DONATE PAGE SEED CONSTANTS
export const initialDonateHero = {
  badge: 'SUPPORT OUR MISSION',
  title: 'Your Support Can Create A Difference',
  description: 'Your contribution can help Ma Gayatri Devi Foundation continue supporting children, women, homeless people and vulnerable communities through food, education, healthcare, skill development and community initiatives.',
  bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  primaryBtnText: 'Donate Now',
  primaryBtnLink: '#upi-donation',
  secondaryBtnText: 'Learn About Us',
  secondaryBtnLink: '/about',
};

export const initialDonateWhySupport = {
  badge: 'WHY SUPPORT US',
  title: 'Every Contribution Can Help Create Change',
  description: 'At Ma Gayatri Devi Foundation, we believe that positive change is possible when people come together. Your support helps us continue our efforts to reach communities and provide meaningful assistance where it is needed most.',
  mainImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
  points: [
    { id: 'p-1', title: 'Food & Nutrition', description: 'Support for children and women through nutritious food and essential support.', iconName: 'Apple', active: true, displayOrder: 1 },
    { id: 'p-2', title: 'Education', description: 'Helping children and women access education and opportunities for a better future.', iconName: 'GraduationCap', active: true, displayOrder: 2 },
    { id: 'p-3', title: 'Healthcare', description: 'Supporting access to medical assistance and essential healthcare facilities.', iconName: 'HeartPulse', active: true, displayOrder: 3 },
    { id: 'p-4', title: 'Community Support', description: 'Helping vulnerable and homeless people through meaningful community initiatives.', iconName: 'Users', active: true, displayOrder: 4 },
  ],
};

export const initialDonateUPISettings = {
  upiId: 'magayatridevi@upi',
  merchantName: 'Ma Gayatri Devi Foundation',
  description: 'Donate any amount you wish. The amount can be entered directly in your UPI app after scanning the QR code or using the UPI ID.',
  enabled: true,
};

export const initialDonateInstructions = {
  title: 'How To Donate',
  steps: [
    { id: 's-1', stepNumber: '01', title: 'Scan The QR Code', description: 'Open your preferred UPI app and scan the QR code.', iconName: 'QrCode', active: true, displayOrder: 1 },
    { id: 's-2', stepNumber: '02', title: 'Enter Your Amount', description: 'Enter the amount you would like to contribute.', iconName: 'DollarSign', active: true, displayOrder: 2 },
    { id: 's-3', stepNumber: '03', title: 'Complete Payment', description: 'Confirm the payment securely through your UPI application.', iconName: 'CheckCircle2', active: true, displayOrder: 3 },
    { id: 's-4', stepNumber: '04', title: 'Share Payment Details', description: 'If you would like to confirm your contribution with the foundation, submit the donation confirmation form below.', iconName: 'Send', active: true, displayOrder: 4 },
  ],
};

export const initialDonateConfirmationConfig = {
  enabled: true,
  title: 'Donation Confirmation',
  description: 'If you have already made a donation and would like to share your payment details with us, please submit the form below.',
  successMessage: 'Thank you for your support. Your donation details have been submitted successfully.',
  allowScreenshot: true,
};

export const initialDonateTrust = {
  title: 'Your Trust Matters To Us',
  description: 'We believe that transparency and responsibility are essential when working for the community. We are committed to using the support we receive towards our social initiatives and activities.',
  points: [
    { id: 't-1', title: 'Responsible Support', description: 'Direct deployment of community aid and resources.', iconName: 'ShieldCheck' },
    { id: 't-2', title: 'Community Focused', description: 'Targeted grassroots programs based on genuine local needs.', iconName: 'Users' },
    { id: 't-3', title: 'Transparent Approach', description: 'Open reporting and responsible governance across all projects.', iconName: 'Eye' },
  ],
};

export const initialDonateCTA = {
  title: 'Together, We Can Make A Difference',
  description: 'Your support can help us continue our efforts to serve communities and create opportunities for a better future.',
  bgImage: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1600&auto=format&fit=crop',
  primaryBtnText: 'Donate Now',
  primaryBtnLink: '#upi-donation',
  secondaryBtnText: 'Contact Us',
  secondaryBtnLink: '/contact',
};

export const initializeFirestoreCMS = async (): Promise<{ success: boolean; message: string }> => {
  try {
    const batch = writeBatch(db);

    // 1. Hero Slides
    for (const slide of initialHeroSlides) {
      batch.set(doc(db, 'heroSlides', slide.id), slide, { merge: true });
    }

    // 2. About
    batch.set(doc(db, 'about', 'main'), initialAboutData, { merge: true });

    // 3. Services
    for (const srv of initialServices) {
      batch.set(doc(db, 'services', srv.id), srv, { merge: true });
    }

    // 4. Events
    for (const evt of initialEvents) {
      batch.set(doc(db, 'events', evt.id), evt, { merge: true });
    }

    // 5. Gallery
    for (const gal of initialGallery) {
      batch.set(doc(db, 'gallery', gal.id), gal, { merge: true });
    }

    // 6. Certificates
    for (const cert of initialCertificates) {
      batch.set(doc(db, 'certificates', cert.id), cert, { merge: true });
    }

    // 7. Team
    for (const tm of initialTeam) {
      batch.set(doc(db, 'teamMembers', tm.id), tm, { merge: true });
    }

    // 8. Donation Settings
    batch.set(doc(db, 'donationSettings', 'main'), initialDonationSettings, { merge: true });

    // 9. Contact
    batch.set(doc(db, 'contact', 'main'), initialContactDetails, { merge: true });

    // 10. Branding
    batch.set(doc(db, 'branding', 'main'), initialBranding, { merge: true });

    // 11. Website Settings
    batch.set(doc(db, 'settings', 'main'), initialWebsiteSettings, { merge: true });

    // 12. About Us Page Sections
    batch.set(doc(db, 'aboutHero', 'main'), initialAboutHero, { merge: true });
    batch.set(doc(db, 'aboutWhoWeAre', 'main'), initialAboutWhoWeAre, { merge: true });
    batch.set(doc(db, 'aboutMission', 'main'), initialAboutMission, { merge: true });
    batch.set(doc(db, 'aboutVision', 'main'), initialAboutVision, { merge: true });
    batch.set(doc(db, 'aboutValues', 'main'), { values: initialAboutValues }, { merge: true });
    batch.set(doc(db, 'aboutStats', 'main'), { stats: initialAboutStats }, { merge: true });
    batch.set(doc(db, 'aboutJourney', 'main'), { journey: initialAboutJourney }, { merge: true });
    batch.set(doc(db, 'aboutWhyWeExist', 'main'), initialAboutWhyWeExist, { merge: true });
    batch.set(doc(db, 'aboutCTA', 'main'), initialAboutCTA, { merge: true });
    for (const tm of initialAboutTeam) {
      batch.set(doc(db, 'aboutTeam', tm.id), tm, { merge: true });
    }

    // 13. Services Page Sections
    batch.set(doc(db, 'servicesHero', 'main'), initialServicesHero, { merge: true });
    batch.set(doc(db, 'servicesIntro', 'main'), initialServicesIntro, { merge: true });
    for (const svc of initialServicesList) {
      batch.set(doc(db, 'servicesList', svc.id), svc, { merge: true });
    }
    batch.set(doc(db, 'servicesImpact', 'main'), { stats: initialServicesImpact }, { merge: true });
    batch.set(doc(db, 'servicesProcess', 'main'), { steps: initialServicesProcess }, { merge: true });
    batch.set(doc(db, 'servicesCommitment', 'main'), initialServicesCommitment, { merge: true });
    batch.set(doc(db, 'servicesCTA', 'main'), initialServicesCTA, { merge: true });

    // 14. Events Page Sections
    batch.set(doc(db, 'eventsHero', 'main'), initialEventsHero, { merge: true });
    batch.set(doc(db, 'eventsIntro', 'main'), initialEventsIntro, { merge: true });
    for (const evt of initialEventsPageList) {
      batch.set(doc(db, 'eventsPageList', evt.id), evt, { merge: true });
    }
    for (const cat of initialEventCategories) {
      batch.set(doc(db, 'eventCategories', cat.id), cat, { merge: true });
    }
    batch.set(doc(db, 'eventsCTA', 'main'), initialEventsCTA, { merge: true });

    // 15. Donate Page Sections
    batch.set(doc(db, 'donateHero', 'main'), initialDonateHero, { merge: true });
    batch.set(doc(db, 'donateWhySupport', 'main'), initialDonateWhySupport, { merge: true });
    batch.set(doc(db, 'donateUPISettings', 'main'), initialDonateUPISettings, { merge: true });
    batch.set(doc(db, 'donateInstructions', 'main'), initialDonateInstructions, { merge: true });
    batch.set(doc(db, 'donateConfirmationConfig', 'main'), initialDonateConfirmationConfig, { merge: true });
    batch.set(doc(db, 'donateTrust', 'main'), initialDonateTrust, { merge: true });
    batch.set(doc(db, 'donateCTA', 'main'), initialDonateCTA, { merge: true });

    await batch.commit();
    return { success: true, message: 'Firestore CMS data successfully initialized!' };
  } catch (error: any) {
    console.error('Error seeding Firestore CMS:', error);
    return { success: false, message: error.message || 'Failed to seed Firestore data.' };
  }
};



