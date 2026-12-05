export type StyleCategory = 'all' | 'braids' | 'wigs' | 'silk' | 'bridal' | 'spa';

export interface SalonStyle {
  id: string;
  code: string;
  category: Exclude<StyleCategory, 'all'>;
  categoryLabel: string;
  name: string;
  durationMin: number;
  priceNgn: number;
  finishNote: string;
  description: string;
  featuredImage?: string;
  featuredAlt?: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  yearsExperience: string;
  specialty: string;
  bio: string;
  image?: string;
  imageAlt?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientContext: string;
  styleName: string;
  quote: string;
}

export interface BookingDay {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
  fullLabel: string;
  isClosed: boolean;
}

export const SALON_CONFIG = {
  brandName: 'ZURI & CROWN',
  address: '14 Adeola Odeku St, Victoria Island, Lagos',
  hours: 'Tue – Sun · 9am – 8pm',
  whatsappNumberE164: '2348095550142',
  whatsappDisplay: '+234 809 555 0142',
  email: 'hello@zuriandcrown.ng',
  heroImage: '/src/assets/images/lagos_salon_hero_1796479857556.jpg',
  heroImageAlt: 'Zuri & Crown luxury hair salon interior in Victoria Island, Lagos',
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const STYLE_CATEGORIES: { id: StyleCategory; label: string }[] = [
  { id: 'all', label: 'All Styles (22)' },
  { id: 'braids', label: 'Braids & Locs' },
  { id: 'wigs', label: 'Wigs & Frontals' },
  { id: 'silk', label: 'Silk Press & Natural' },
  { id: 'bridal', label: 'Colour & Bridal' },
  { id: 'spa', label: 'Scalp & Hair Care' },
];

export const SALON_STYLES: SalonStyle[] = [
  // Braids & Locs
  {
    id: 'boho-knotless',
    code: '01',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Boho Goddess Knotless Braids',
    durationMin: 240,
    priceNgn: 85000,
    finishNote: 'Waist-length · Human hair curls',
    description:
      'Light, pain-free knotless braids blended with soft human-hair curls that move effortlessly.',
    featuredImage: '/src/assets/images/style_knotless_braids_1796479859186.jpg',
    featuredAlt: 'Woman wearing waist-length boho knotless braids with soft curly ends',
  },
  {
    id: 'waist-knotless',
    code: '02',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Classic Waist-Length Knotless Braids',
    durationMin: 210,
    priceNgn: 55000,
    finishNote: 'Small or Medium parts',
    description:
      'Neat square parting with zero tension at the roots and a silky hot-water dip finish.',
  },
  {
    id: 'fulani-feedin',
    code: '03',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Fulani Feed-In Braids & Curls',
    durationMin: 150,
    priceNgn: 48000,
    finishNote: 'Half-up braided pattern',
    description:
      'Clean cornrows in front paired with flowing braids or curls at the back, plus optional gold cuffs.',
  },
  {
    id: 'lemonade-stitch',
    code: '04',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Side-Swept Lemonade Stitch Braids',
    durationMin: 120,
    priceNgn: 38000,
    finishNote: 'Sharp stitch lines',
    description:
      'Crisp side-swept stitch cornrows styled cleanly for everyday wear or weekend trips.',
  },
  {
    id: 'passion-twists',
    code: '05',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Island Passion & Spring Twists',
    durationMin: 180,
    priceNgn: 52000,
    finishNote: 'Bouncy lightweight volume',
    description:
      'Soft, juicy two-strand twists made with water-wave hair for natural bounce and shine.',
  },
  {
    id: 'butterfly-locs',
    code: '06',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Distressed Butterfly & Soft Faux Locs',
    durationMin: 210,
    priceNgn: 68000,
    finishNote: 'Mid-back or Waist',
    description:
      'Textured, relaxed locs wrapped lightly so your scalp stays comfortable from day one.',
  },
  {
    id: 'mens-stitch',
    code: '07',
    category: 'braids',
    categoryLabel: 'Braids & Locs',
    name: 'Men’s Stitch Cornrows & Clean Line-Up',
    durationMin: 75,
    priceNgn: 25000,
    finishNote: 'Straight-back or Freestyle',
    description:
      'Sharp, symmetrical stitch braids finished with soothing scalp oil and a crisp hairline edge.',
  },

  // Wigs & Frontals
  {
    id: 'hd-frontal-melt',
    code: '08',
    category: 'wigs',
    categoryLabel: 'Wigs & Frontals',
    name: 'HD Lace Frontal Install & Melt',
    durationMin: 120,
    priceNgn: 65000,
    finishNote: 'Bleached knots · Bone straight or Waves',
    description:
      'Natural hairline plucking, knot tinting, invisible lace melt, and sleek flat-iron styling.',
    featuredImage: '/src/assets/images/style_frontal_melt_1796479858222.jpg',
    featuredAlt: 'Woman wearing a sleek middle-part HD lace frontal wig with seamless hairline',
  },
  {
    id: 'closure-install',
    code: '09',
    category: 'wigs',
    categoryLabel: 'Wigs & Frontals',
    name: '5×5 Closure Wig Customisation & Fit',
    durationMin: 90,
    priceNgn: 45000,
    finishNote: 'Glueless everyday wear',
    description:
      'Flat braid-down, secure elastic band adjustment, and realistic parting you can take off anytime.',
  },
  {
    id: 'sew-in-weave',
    code: '10',
    category: 'wigs',
    categoryLabel: 'Wigs & Frontals',
    name: 'Traditional Leave-Out or Closure Sew-In',
    durationMin: 150,
    priceNgn: 55000,
    finishNote: 'Flat base · Seamless blend',
    description:
      'Breathable flat-braid foundation with neat track sewing and smooth natural blend.',
  },
  {
    id: 'wig-revamp',
    code: '11',
    category: 'wigs',
    categoryLabel: 'Wigs & Frontals',
    name: 'Full Wig Revamp (Wash, Detox & Restyle)',
    durationMin: 90,
    priceNgn: 32000,
    finishNote: 'Brings old wigs back to life',
    description:
      'Clears old glue, deep-conditions your bundles, tightens loose tracks, and restyles fresh.',
  },
  {
    id: 'hollywood-waves',
    code: '12',
    category: 'wigs',
    categoryLabel: 'Wigs & Frontals',
    name: 'Big Bouncy Curls / Hollywood Waves',
    durationMin: 60,
    priceNgn: 28000,
    finishNote: 'Party & dinner ready',
    description:
      'Pinned barrel curls styled for volume, movement, and humidity hold all evening.',
  },

  // Silk Press & Natural
  {
    id: 'glass-silk-press',
    code: '13',
    category: 'silk',
    categoryLabel: 'Silk Press & Natural',
    name: 'Glass-Hair Silk Press & Trim',
    durationMin: 105,
    priceNgn: 42000,
    finishNote: 'Heat-protected · Silky swing',
    description:
      'Detox wash, steam hydration mask, smooth ceramic press, and a healthy split-end dusting trim.',
    featuredImage: '/src/assets/images/style_silk_press_1796479859429.jpg',
    featuredAlt: 'Stylist brushing glossy straightened natural hair during a silk press session',
  },
  {
    id: 'curly-cut-define',
    code: '14',
    category: 'silk',
    categoryLabel: 'Silk Press & Natural',
    name: 'Natural Hair Trim & Curl Definition',
    durationMin: 90,
    priceNgn: 38000,
    finishNote: '4A – 4C moisture boost',
    description:
      'Shape-up trim for natural coils followed by rich botanical curl cream and diffused drying.',
  },
  {
    id: 'relaxer-wrap',
    code: '15',
    category: 'silk',
    categoryLabel: 'Silk Press & Natural',
    name: 'Gentle Relaxer Touch-Up & Wrap Set',
    durationMin: 90,
    priceNgn: 35000,
    finishNote: 'Scalp-protected · Soft shine',
    description:
      'Careful base protection, regrowth smoothing, protein neutralising wash, and silky wrap.',
  },
  {
    id: 'sleek-ponytail',
    code: '16',
    category: 'silk',
    categoryLabel: 'Silk Press & Natural',
    name: 'Sleek High or Low Ponytail',
    durationMin: 75,
    priceNgn: 30000,
    finishNote: 'Glass finish · Smooth edges',
    description:
      'Flawlessly slicked base wrapped with sleek bundles for a clean, lifted everyday or party look.',
  },

  // Colour & Bridal
  {
    id: 'honey-balayage',
    code: '17',
    category: 'bridal',
    categoryLabel: 'Colour & Bridal',
    name: 'Honey & Caramel Highlights / Balayage',
    durationMin: 180,
    priceNgn: 115000,
    finishNote: 'Bond-safe brightening',
    description:
      'Warm sunlit honey and caramel tones hand-painted to flatter rich complexions without breakage.',
  },
  {
    id: 'jet-burgundy-gloss',
    code: '18',
    category: 'bridal',
    categoryLabel: 'Colour & Bridal',
    name: 'Rich Jet-Black or Burgundy Wine Tint',
    durationMin: 90,
    priceNgn: 48000,
    finishNote: 'Natural hair or Wigs',
    description:
      'Ammonia-free gloss colour that deepens tone and gives hair a healthy mirror-like glow.',
  },
  {
    id: 'bridal-couture',
    code: '19',
    category: 'bridal',
    categoryLabel: 'Colour & Bridal',
    name: 'Bridal Hair Styling & Pre-Wedding Trial',
    durationMin: 150,
    priceNgn: 150000,
    finishNote: 'White wedding or Trad look',
    description:
      'Dedicated private session to craft a long-lasting bridal updo, waves, or veil placement.',
  },

  // Scalp & Hair Care
  {
    id: 'peppermint-detox',
    code: '20',
    category: 'spa',
    categoryLabel: 'Scalp & Hair Care',
    name: 'Steam & Peppermint Scalp Detox',
    durationMin: 60,
    priceNgn: 35000,
    finishNote: 'Best right after takedown',
    description:
      'Clears buildup, opens pores with warm rosemary steam, and finishes with a relaxing scalp massage.',
  },
  {
    id: 'keratin-infusion',
    code: '21',
    category: 'spa',
    categoryLabel: 'Scalp & Hair Care',
    name: 'Keratin Frizz-Control Treatment',
    durationMin: 90,
    priceNgn: 75000,
    finishNote: 'Lasts up to 12 weeks',
    description:
      'Smooths frizz and protects hair from Lagos humidity while keeping natural bounce.',
  },
  {
    id: 'shea-protein-mask',
    code: '22',
    category: 'spa',
    categoryLabel: 'Scalp & Hair Care',
    name: 'Deep Protein & Shea Moisture Mask',
    durationMin: 45,
    priceNgn: 25000,
    finishNote: 'Strengthens dry ends',
    description:
      'Warm hooded treatment that restores softness and strength after braids or heat styling.',
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'any',
    name: 'Any Available Stylist',
    role: 'Fastest Booking',
    yearsExperience: 'Senior team',
    specialty: 'Matched to your style',
    bio: 'We pair you straight with the best available senior stylist for the look you picked.',
  },
  {
    id: 'amaka',
    name: 'Amaka Okafor',
    role: 'Lead Braider & Bridal Stylist',
    yearsExperience: '12 yrs experience',
    specialty: 'Knotless Braids, Fulani Styles & Bridal Looks',
    bio: 'Famous around Victoria Island for neat, painless knotless parting and wedding hair that stays fresh from morning till afterparty.',
    image: '/src/assets/images/stylist_amaka_lagos_1796479858753.jpg',
    imageAlt: 'Portrait of stylist Amaka Okafor smiling inside Zuri & Crown salon',
  },
  {
    id: 'tunde',
    name: 'Tunde Adeyemi',
    role: 'Frontal, Silk Press & Colour Pro',
    yearsExperience: '10 yrs experience',
    specialty: 'Invisible Lace Melts, Silk Press & Caramel Colour',
    bio: 'Your go-to for natural-looking frontal installs, bouncy heat-safe silk presses, and rich custom colour blends.',
    image: '/src/assets/images/stylist_tunde_lagos_1796479858826.jpg',
    imageAlt: 'Portrait of stylist Tunde Adeyemi standing beside salon mirror',
  },
];

export const STUDIO_METRICS = [
  { label: 'Happy Lagos Guests', value: '4,200+', detail: 'Styled in Victoria Island' },
  { label: 'Clients Who Come Back', value: '97%', detail: 'Regular monthly visitors' },
  { label: 'Clear Naira Pricing', value: '100% ₦', detail: 'No surprise salon add-ons' },
  { label: 'WhatsApp Reply Speed', value: '< 5 min', detail: 'Real person at our desk' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Chioma Nwosu',
    clientContext: 'Film Producer, Ikoyi',
    styleName: 'Boho Goddess Knotless Braids',
    quote:
      'Loved that I could see every style and exact Naira price right on the page. Booked on WhatsApp in half a minute, walked into Adeola Odeku, and Amaka gave me the neatest, lightest braids ever.',
  },
  {
    id: 't2',
    clientName: 'Damilola Bakare',
    clientContext: 'Finance Lead, Victoria Island',
    styleName: 'HD Lace Frontal Melt & Wig Revamp',
    quote:
      'Tunde’s lace melt looked like it grew straight out of my scalp—even in bright sunlight. Zero stress, super welcoming vibe, and quick WhatsApp rescheduling whenever work runs late.',
  },
];

export const TIME_SLOTS = ['09:30', '11:00', '12:30', '14:30', '16:00', '17:30', '18:45'];

export function getUpcomingDays(count = 14): BookingDay[] {
  const days: BookingDay[] = [];
  const today = new Date();
  const dayFormatter = new Intl.DateTimeFormat('en-NG', { weekday: 'short' });
  const monthFormatter = new Intl.DateTimeFormat('en-NG', { month: 'short' });
  const fullFormatter = new Intl.DateTimeFormat('en-NG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const weekdayIndex = d.getDay();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');

    days.push({
      iso: `${yyyy}-${mm}-${dd}`,
      dayShort: i === 0 ? 'Today' : dayFormatter.format(d),
      dateNum: dd,
      monthShort: monthFormatter.format(d),
      fullLabel: fullFormatter.format(d),
      isClosed: weekdayIndex === 1,
    });
  }
  return days;
}
