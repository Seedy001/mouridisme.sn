export const SITE_CONFIG = {
    name: 'Mouridisme.SN',
    description: 'Le portail officiel du Mouridisme - Découvrez l\'histoire, les enseignements et la spiritualité de la confrérie mouride fondée par Cheikh Ahmadou Bamba.',
    url: 'https://mouridisme.sn',
    ogImage: '/images/og-image.jpg',
    keywords: [
        'Mouridisme',
        'Cheikh Ahmadou Bamba',
        'Touba',
        'Islam',
        'Sénégal',
        'Confrérie',
        'Spiritualité',
        'Khassida',
        'Magal',
    ],
};

export const NAV_LINKS = [
    { href: '/', label: 'Accueil' },
    { href: '/articles', label: 'Articles' },
    { href: '/khalifes', label: 'Khalifes' },
    { href: '/bibliotheque', label: 'Bibliothèque' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact' },
];

export const ADMIN_NAV_LINKS = [
    { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/admin/articles', label: 'Articles', icon: 'FileText' },
    { href: '/admin/khalifes', label: 'Khalifes', icon: 'Users' },
    { href: '/admin/categories', label: 'Catégories', icon: 'Tags' },
    { href: '/admin/medias', label: 'Médias', icon: 'Image' },
    { href: '/admin/contacts', label: 'Messages', icon: 'Mail' },
];

export const PAGINATION = {
    defaultPageSize: 12,
    pageSizeOptions: [6, 12, 24, 48],
};

export const SOCIAL_LINKS = {
    facebook: 'https://facebook.com/mouridisme',
    twitter: 'https://twitter.com/mouridisme',
    youtube: 'https://youtube.com/mouridisme',
    instagram: 'https://instagram.com/mouridisme',
};

export const CONTACT_INFO = {
    email: 'contact@mouridisme.sn',
    phone: '+221 33 XXX XX XX',
    address: 'Touba, Sénégal',
};
