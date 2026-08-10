import { Project, ServiceItem, Article, JobRole, TeamMember, StatItem } from '../types';

export const COMPANY_INFO = {
  name: 'Viralup Technologies',
  tagline: 'Creative Minds. Digital Impact.',
  address: 'New No. 42, Old No. 21, 2nd Floor, 3rd Main Road, Kotturpuram, Chennai - 600 085, Tamil Nadu, India.',
  phone: '+91 79045 02435',
  email: 'hello@viralup.com',
  whatsapp: '+91 79045 02435',
  hours: {
    weekdays: 'Mon - Fri  9:30 AM – 6:30 PM',
    weekend: 'Sat - Sun  Closed'
  },
  socials: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    behance: 'https://behance.net',
    dribbble: 'https://dribbble.com'
  }
};

export const HOME_STATS: StatItem[] = [
  { value: '8+', label: 'Years of Experience', icon: 'lightbulb' },
  { value: '150+', label: 'Projects Delivered', icon: 'rocket' },
  { value: '75+', label: 'Happy Clients', icon: 'heart' },
  { value: '∞', label: 'Ideas Unstoppable', icon: 'trending' }
];

export const WORK_STATS: StatItem[] = [
  { value: '150+', label: 'Projects Delivered', icon: 'trophy' },
  { value: '75+', label: 'Happy Clients', icon: 'smile' },
  { value: '300%+', label: 'Average Growth Achieved', icon: 'trending' },
  { value: '8+', label: 'Industries Served', icon: 'rocket' }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'branding',
    title: 'Branding & Identity',
    description: 'We create distinctive brands that stand out, connect emotionally and stay memorable.',
    iconName: 'lightbulb',
    color: '#FFC700',
    bgSplatter: 'from-amber-500/20 to-yellow-600/10',
    details: [
      'Brand Strategy & Positioning',
      'Visual Identity & Logo Design',
      'Brand Guidelines & Systems',
      'Packaging & Product Design'
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-backed strategies and creative campaigns that drive traffic, leads and conversions.',
    iconName: 'megaphone',
    color: '#EC4899',
    bgSplatter: 'from-pink-500/20 to-rose-600/10',
    details: [
      'Social Media Marketing',
      'SEO & Content Strategy',
      'Influencer Marketing',
      'Email & Lifecycle Campaigns'
    ]
  },
  {
    id: 'creative-design',
    title: 'Creative Design',
    description: 'Bold visuals and compelling designs that tell your story beautifully.',
    iconName: 'pencil',
    color: '#A855F7',
    bgSplatter: 'from-purple-500/20 to-indigo-600/10',
    details: [
      'UI/UX & Product Design',
      'Graphic Design & Illustrations',
      'Marketing Creatives & Collaterals',
      'Motion Graphics & Animation'
    ]
  },
  {
    id: 'web-app',
    title: 'Web & App Development',
    description: 'Scalable, secure and high-performing websites and applications.',
    iconName: 'code',
    color: '#3B82F6',
    bgSplatter: 'from-blue-500/20 to-cyan-600/10',
    details: [
      'Full-Stack Web Development',
      'Custom React & Next.js Apps',
      'E-Commerce Solutions',
      'Mobile App Development'
    ]
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    description: 'ROI-focused campaigns across paid media platforms to maximize results.',
    iconName: 'trending-up',
    color: '#22C55E',
    bgSplatter: 'from-emerald-500/20 to-green-600/10',
    details: [
      'Google & Meta Ads',
      'Conversion Rate Optimization',
      'Retargeting & Audience Funnels',
      'Analytics & Performance Audits'
    ]
  },
  {
    id: 'content-video',
    title: 'Content & Video Production',
    description: 'Stories that engage, entertain and inspire across every digital platform.',
    iconName: 'video',
    color: '#F97316',
    bgSplatter: 'from-orange-500/20 to-amber-600/10',
    details: [
      'Video Ad Production',
      'Reels & Short Form Content',
      'Copywriting & Scripting',
      'Photography & Product Shoots'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'zyra',
    title: 'Building a Wellness Brand That Connects',
    category: 'Branding',
    filterTag: 'Branding',
    subtitle: 'Zyra Wellness',
    description: 'From identity to packaging, we crafted a brand that feels natural, premium and deeply trustworthy.',
    bgImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#7E22CE',
    stats: [
      { label: 'Brand Awareness', value: '250%' },
      { label: 'Customer Retention', value: '88%' }
    ],
    client: 'Zyra Wellness Ltd.',
    year: '2024',
    challenge: 'Standing out in a congested premium wellness market requires authentic visual storytelling.',
    solution: 'Designed eco-luxury tactile packaging paired with organic typographic brand guidelines.'
  },
  {
    id: 'echo',
    title: 'Turning Sound Into a Movement',
    category: 'Digital Marketing',
    filterTag: 'Digital Marketing',
    subtitle: 'echo Audio',
    description: 'A data-driven social media and influencer strategy that amplified reach by 300%+ and sold out 3 cities.',
    bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#3B82F6',
    stats: [
      { label: 'Reach Growth', value: '300%+' },
      { label: 'Tickets Sold', value: '45,000+' }
    ],
    client: 'Echo Live Fest',
    year: '2024',
    challenge: 'Igniting hype and driving rapid ticket sales across multi-city venue tours.',
    solution: 'Engineered viral TikTok & IG Reel campaigns backed by micro-influencer ambassador networks.'
  },
  {
    id: 'greenova',
    title: 'Sustainable by Nature, Loved by All',
    category: 'Branding & Packaging',
    filterTag: 'Branding',
    subtitle: 'Greenova Organics',
    description: 'A fresh brand identity and packaging design that positioned Greenova as a category leader.',
    bgImage: 'https://images.unsplash.com/photo-1608248597261-e4d994e43be4?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#22C55E',
    stats: [
      { label: 'Retail Shelf Growth', value: '180%' },
      { label: 'Organic Social Reach', value: '420K' }
    ],
    client: 'Greenova Organics Inc.',
    year: '2024'
  },
  {
    id: 'fintra',
    title: 'A Fintech Experience That Builds Trust',
    category: 'Web & App',
    filterTag: 'Web & App',
    subtitle: 'Fintra App',
    description: 'We designed and developed a secure, intuitive platform that simplified investments for everyone.',
    bgImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#6366F1',
    stats: [
      { label: 'Active Users', value: '120,000+' },
      { label: 'App Rating', value: '4.9/5' }
    ],
    client: 'Fintra Wealth Technologies',
    year: '2024'
  },
  {
    id: 'velocite',
    title: 'Go Fast. Break Limits.',
    category: 'Creative Campaigns',
    filterTag: 'Creative Campaigns',
    subtitle: 'Velocité Sportswear',
    description: 'A 360° campaign that redefined the brand’s positioning and drove a 40% increase in sales.',
    bgImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    accentColor: '#EF4444',
    stats: [
      { label: 'Sales Increase', value: '+40%' },
      { label: 'Video Views', value: '2.5M+' }
    ],
    client: 'Velocité Gear',
    year: '2024'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'new-rules-brand-building',
    title: 'The New Rules of Brand Building in the Digital-First World',
    category: 'BRANDING',
    summary: 'What it really takes to build a brand people love, share and remember in 2025.',
    author: 'Viralup Team',
    date: 'Nov 12, 2024',
    readTime: '8 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    content: [
      'In today’s hyper-connected landscape, brand building has shifted from push advertising to creating meaningful, resonant culture.',
      'Brands that win in 2025 prioritize high-velocity visual consistency, genuine customer affinity, and interactive digital touchpoints.',
      'By focusing on memorable identity systems, authentic storytelling, and community engagement, brands transcend transactional relationships into viral brand loyalty.'
    ]
  },
  {
    id: 'social-media-trends-2025',
    title: 'Social Media Trends to Watch in 2025',
    category: 'DIGITAL MARKETING',
    summary: "What's changing, what's working and where brands should focus next.",
    author: 'Viralup Team',
    date: 'Nov 5, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'psychology-of-colors',
    title: 'The Psychology of Colors in Brand Communication',
    category: 'BRANDING',
    summary: 'How the right color choices can influence perception and drive action.',
    author: 'Viralup Team',
    date: 'Oct 28, 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'high-performance-websites',
    title: 'Why High-Performance Websites Win More Business',
    category: 'WEB & APP',
    summary: 'Speed, UX and design — the new growth engine for modern brands.',
    author: 'Viralup Team',
    date: 'Oct 20, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  }
];

export const JOB_ROLES: JobRole[] = [
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    team: 'Design Team',
    location: 'Chennai',
    type: 'Full-time',
    iconBg: 'bg-purple-600',
    color: '#9333EA',
    description: 'We are seeking an imaginative Graphic Designer with an eagle eye for brand identity, typography, and visual storytelling.',
    requirements: [
      '3+ years experience in brand & visual design',
      'Expert in Adobe Photoshop, Illustrator, and Figma',
      'Strong portfolio demonstrating brand identity systems & marketing collaterals'
    ]
  },
  {
    id: 'digital-marketing-executive',
    title: 'Digital Marketing Executive',
    team: 'Marketing Team',
    location: 'Chennai',
    type: 'Full-time',
    iconBg: 'bg-amber-500',
    color: '#F59E0B',
    description: 'Drive growth and lead generation for top-tier client campaigns using data-backed social media & search strategies.',
    requirements: [
      '2+ years running paid campaigns on Meta & Google Ads',
      'Proven track record of ROI optimization',
      'Exceptional analytical and copy-structuring skills'
    ]
  },
  {
    id: 'web-developer-front-end',
    title: 'Web Developer (Front End)',
    team: 'Development Team',
    location: 'Chennai',
    type: 'Full-time',
    iconBg: 'bg-rose-600',
    color: '#E11D48',
    description: 'Build lightning-fast, high-converting React & TypeScript websites with smooth animations and pixel-perfect attention to detail.',
    requirements: [
      '3+ years experience with React, TypeScript, and Tailwind CSS',
      'Familiarity with motion design, Vite, and performance optimization',
      'Strong understanding of responsive layouts and cross-browser consistency'
    ]
  },
  {
    id: 'copywriter',
    title: 'Copywriter',
    team: 'Creative Team',
    location: 'Chennai',
    type: 'Full-time',
    iconBg: 'bg-emerald-600',
    color: '#059669',
    description: 'Craft punchy, unforgettable hooks, scripts, ad copies, and brand taglines that make audiences pause and act.',
    requirements: [
      '2+ years agency copywriting experience',
      'A flair for short-form social hooks and brand narrative scripts',
      'Mastery of English with sharp creative rhythm'
    ]
  },
  {
    id: 'performance-marketing-specialist',
    title: 'Performance Marketing Specialist',
    team: 'Marketing Team',
    location: 'Chennai',
    type: 'Full-time',
    iconBg: 'bg-blue-600',
    color: '#2563EB',
    description: 'Lead multi-funnel performance marketing channels, conversion rate optimization, and media buying for high-growth brands.',
    requirements: [
      '3+ years managing multi-lakh monthly ad budgets',
      'Deep knowledge of Google Analytics 4, Meta Pixel, and attribution models',
      'Obsessed with CAC, ROAS, and conversion metrics'
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    title: 'Creative Thinkers',
    role: 'Design & Strategy',
    bgSplashColor: '#FFC700',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '2',
    title: 'Strategic Minds',
    role: 'Growth & Insights',
    bgSplashColor: '#7E22CE',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '3',
    title: 'Design Obsessives',
    role: 'UI/UX & Visuals',
    bgSplashColor: '#EC4899',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: '4',
    title: 'Digital Natives',
    role: 'Development & Media',
    bgSplashColor: '#22C55E',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    icon: 'search',
    description: 'We dive deep to understand your brand, audience and business goals.'
  },
  {
    number: '02',
    title: 'Strategize',
    icon: 'lightbulb',
    description: 'We craft data-driven strategies tailored to create real impact.'
  },
  {
    number: '03',
    title: 'Create',
    icon: 'pencil',
    description: 'Our creatives bring ideas to life with compelling design and content.'
  },
  {
    number: '04',
    title: 'Execute',
    icon: 'rocket',
    description: 'We launch with precision across the right channels and platforms.'
  },
  {
    number: '05',
    title: 'Optimize',
    icon: 'trending',
    description: 'We analyze, learn and optimize to deliver continuous growth.'
  }
];

export const VALUES_LIST = [
  {
    title: 'Passion',
    icon: 'heart',
    description: 'We love what we do, and it shows in everything we create.'
  },
  {
    title: 'Curiosity',
    icon: 'search',
    description: 'We question, explore and dig deeper to find the right ideas.'
  },
  {
    title: 'Creativity',
    icon: 'pencil',
    description: 'We turn ideas into stories that people remember.'
  },
  {
    title: 'Impact',
    icon: 'target',
    description: 'We focus on results that drive growth and make a difference.'
  },
  {
    title: 'Collaboration',
    icon: 'users',
    description: 'We work together, with you, not just for you.'
  }
];

export const PERKS_LIST = [
  {
    title: 'Creative Freedom',
    icon: 'star',
    description: 'Big ideas need space. We give you both.'
  },
  {
    title: 'Growth Mindset',
    icon: 'rocket',
    description: 'Learn, experiment and level up. Always.'
  },
  {
    title: 'Great People',
    icon: 'users',
    description: 'Work with smart, humble and fun people.'
  },
  {
    title: 'Meaningful Impact',
    icon: 'heart',
    description: 'Your work will inspire, influence and matter.'
  },
  {
    title: 'Flexible Culture',
    icon: 'clock',
    description: 'Flexible hours, remote options and trust.'
  },
  {
    title: 'Perks & More',
    icon: 'gift',
    description: 'Cool perks, celebrations and lots of chai!'
  }
];
