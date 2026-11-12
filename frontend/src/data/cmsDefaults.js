import { services } from '@/data/services';
import { portfolioProjects } from '@/data/portfolio';
import { steps } from '@/data/process';
import { whyChooseUs } from '@/data/whyChooseUs';
import { testimonials } from '@/data/testimonials';
import { faqs } from '@/data/faqs';

const wcuIcons = ['Palette', 'Sparkles', 'Smartphone', 'Share2', 'Layers', 'Headset'];

// Default CMS payloads — used as fallbacks when the backend has no content
// for a section, and as the starting point in the /admin editor.
export const SECTION_DEFAULTS = {
  hero: {
    eyebrow: 'IHPBA Studio — Digital Invitations & Websites',
    title: 'Every Celebration Deserves a',
    highlight: 'Beautiful Beginning.',
    description:
      'From unforgettable wedding invitations to personalized digital experiences, we bring your special moments to life.',
    primaryLabel: 'Explore Our Work',
    primaryHref: '/portfolio',
    secondaryLabel: 'Create Your Invitation',
    secondaryHref: '/enquire',
  },

  occasions: [
    { id: 'website', title: 'Make Your Website', subtitle: 'Event sites, portfolios & business pages', icon: 'Globe', ghost: 'Website', href: '/enquire?service=event-website&eventType=Website' },
    { id: 'wedding-card', title: 'Digital Wedding Card', subtitle: 'Elegant animated wedding invitations', icon: 'Heart', ghost: 'Wedding', href: '/enquire?service=wedding&eventType=Wedding' },
    { id: 'party-card', title: 'Party Card', subtitle: 'Bold invites for every kind of party', icon: 'PartyPopper', ghost: 'Party', href: '/enquire?service=party&eventType=Party' },
    { id: 'engagement', title: 'Engagement Card', subtitle: 'Romantic cards for your promise', icon: 'Gem', ghost: 'Engagement', href: '/enquire?service=engagement&eventType=Engagement' },
    { id: 'birthday', title: 'Birthday Party Card', subtitle: 'Playful invites for milestone birthdays', icon: 'Cake', ghost: 'Birthday', href: '/enquire?service=birthday&eventType=Birthday' },
    { id: 'baraat', title: 'Barat', subtitle: 'Groom’s procession invitation card', icon: 'Crown', ghost: 'Barat', href: '/enquire?service=wedding&eventType=Barat' },
    { id: 'reception', title: 'Reception', subtitle: 'Grand reception invitation websites', icon: 'Sparkles', ghost: 'Reception', href: '/enquire?service=wedding&eventType=Reception' },
    { id: 'farewell', title: 'Farewell', subtitle: 'Send-offs worth remembering forever', icon: 'Moon', ghost: 'Farewell', href: '/enquire?service=party&eventType=Farewell' },
  ],

  services: {
    heading: {
      eyebrow: 'What We Do',
      title: 'Services Crafted for Every Celebration',
      description: 'From intimate gatherings to grand weddings — bespoke digital invitations and websites designed to impress.',
    },
    items: services,
  },

  portfolio: {
    heading: {
      eyebrow: 'Our Work',
      title: "Invitations & Websites We've Crafted",
      description: 'Real projects, live demos and a growing portfolio of celebrations brought to life.',
    },
    items: portfolioProjects,
  },

  process: {
    heading: {
      eyebrow: 'The Process',
      title: 'How It Works',
      description: 'A simple, transparent journey from your first message to a shareable invitation your guests will love.',
    },
    items: steps,
  },

  'why-choose-us': {
    heading: {
      eyebrow: 'Why IHPBA Studio',
      title: 'The Difference Is in the Details',
      description: 'We obsess over the little things so your invitation feels as special as your celebration.',
    },
    items: whyChooseUs.map((item, i) => ({ ...item, icon: wcuIcons[i] || 'Sparkles' })),
  },

  testimonials: {
    heading: {
      eyebrow: 'Kind Words',
      title: 'What Our Clients Say',
      description: 'Real feedback from couples and families who trusted us with their celebrations.',
    },
    items: testimonials,
  },

  faqs: {
    heading: {
      eyebrow: 'Questions',
      title: 'Frequently Asked Questions',
      description: 'Everything you need to know before creating your digital invitation or event website.',
    },
    items: faqs,
  },

  cta: {
    eyebrow: 'Ready When You Are',
    title: "Let's Create Something Beautiful",
    description:
      "Share your event details and we'll bring your vision to life — elegant, personal and unforgettable.",
    primaryLabel: 'Start Your Enquiry',
    primaryHref: '/enquire',
    secondaryLabel: 'Follow on Instagram',
    secondaryHref: 'https://www.instagram.com/ihpba_studio',
  },

  about: {
    eyebrow: 'About Us',
    title: 'A Studio Built on Celebration',
    description:
      'IHPBA Studio is a creative digital studio specializing in premium invitations and websites for weddings, engagements and every kind of meaningful event.',
    paragraphs: [
      'We believe a celebration deserves more than a message or a card. It deserves an experience — one that feels personal, beautiful and unforgettable from the very first tap.',
      'From animated wedding invitations to full event websites, we combine elegant design, thoughtful storytelling and modern technology to create digital experiences your guests will genuinely enjoy opening and sharing.',
    ],
    values: [
      { icon: 'Heart', title: 'Crafted with Care', text: 'Every project is designed by hand — no templates, no shortcuts.' },
      { icon: 'Sparkles', title: 'Attention to Detail', text: 'Typography, motion, spacing and emotion — the details make the difference.' },
      { icon: 'Smartphone', title: 'Built for Phones', text: 'Most guests open invitations on mobile, so mobile experience comes first.' },
      { icon: 'Users', title: 'Client-First', text: 'Revisions, communication and support are built into every project.' },
    ],
  },
};

export const SECTION_LABELS = {
  hero: 'Hero (Home top banner)',
  occasions: 'Occasion Cards slideshow',
  services: 'Services (home + services page)',
  portfolio: 'Portfolio (home preview + portfolio page)',
  process: 'How It Works steps',
  'why-choose-us': 'Why Choose Us',
  testimonials: 'Testimonials',
  faqs: 'FAQs',
  cta: 'Call to Action banner',
  about: 'About page',
};
