export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export const mainNavLinks: NavItem[] = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/journal' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' }
];

export const megaMenuData = {
  shopByAge: [
    { label: '2–3 years', href: '/shop?ageRange=2%E2%80%933+years', desc: 'Tactile blocks & sensory play' },
    { label: '4–5 years', href: '/shop?ageRange=4%E2%80%935+years', desc: 'Pretend play & early STEM' },
    { label: '6–8 years', href: '/shop?ageRange=6%E2%80%938+years', desc: 'Crafts, puzzles & outdoor gear' },
    { label: '9–12 years', href: '/shop?ageRange=9%E2%80%9312+years', desc: 'Robotics, architecture & science' }
  ],
  shopByType: [
    { label: 'Building & Construction', href: '/shop/building' },
    { label: 'Pretend Play', href: '/shop/pretend-play' },
    { label: 'Arts & Crafts', href: '/shop/arts-crafts' },
    { label: 'Puzzles & Games', href: '/shop/puzzles-games' },
    { label: 'Outdoor & Adventure', href: '/shop/outdoor' },
    { label: 'STEM & Discovery', href: '/shop/stem' },
    { label: 'Plush & Soft Toys', href: '/shop/plush' },
    { label: 'Books & Storytelling', href: '/shop/books' }
  ],
  shopByOccasion: [
    { label: 'Birthday Gifts', href: '/collections/birthday-edit' },
    { label: 'Gifts Under £25', href: '/shop?priceRange=under-25' },
    { label: 'Gifts Under £50', href: '/shop?priceRange=under-50' },
    { label: 'Best Sellers', href: '/shop?sort=rating' },
    { label: 'New Arrivals', href: '/shop?sort=newest' }
  ],
  featuredCard: {
    title: 'The Birthday Edit',
    subtitle: 'Curated gift-ready toys for unforgettable celebrations.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    href: '/collections/birthday-edit',
    ctaText: 'Explore Gifts'
  }
};

export const footerData = {
  shop: [
    { label: 'All Toys', href: '/shop' },
    { label: 'Building & Construction', href: '/shop/building' },
    { label: 'STEM & Discovery', href: '/shop/stem' },
    { label: 'Pretend Play', href: '/shop/pretend-play' },
    { label: 'Puzzles & Games', href: '/shop/puzzles-games' },
    { label: 'The Birthday Edit', href: '/collections/birthday-edit' }
  ],
  help: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Delivery & Shipping', href: '/faq' },
    { label: 'Returns & Exchanges', href: '/faq' },
    { label: 'Track Order', href: '/faq' },
    { label: 'Help Center / FAQ', href: '/faq' }
  ],
  about: [
    { label: 'Our Story', href: '/about' },
    { label: 'Play Journal', href: '/journal' },
    { label: 'Safety Standards', href: '/about#safety' },
    { label: 'Sustainability Commitment', href: '/about#sustainability' },
    { label: 'Accessibility', href: '/accessibility' }
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Accessibility Statement', href: '/accessibility' }
  ]
};
