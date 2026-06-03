export const SITE_CONFIG = {
    name: 'Mouridisme.info',
    description: 'Le portail officiel du Mouridisme - Découvrez l\'histoire, les enseignements et la spiritualité de la confrérie mouride fondée par Cheikh Ahmadou Bamba.',
    url: 'https://mouridisme.info',
    ogImage: 'https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/bamba01.jpeg',
    keywords: [
        'mouridisme',
        'mouride',
        'cheikh ahmadou bamba',
        'serigne touba',
        'touba',
        'grand magal',
        'magal touba',
        'khassida',
        'khassaide',
        'confrérie mouride',
        'islam sénégal',
        'khalife général mouride',
        'serigne mountakha mbacké',
        'histoire mouridisme',
        'gamou',
        'magal porokhane',
        'kazu rajab',
        'wolofal',
        'daara',
        'tarbiya mouride',
        'spiritualité mouride',
        'enseignements cheikh ahmadou bamba',
        'tariqa mouride',
        'baye fall',
        'serigne saliou mbacké',
        'wird mouride',
    ],
};

export const NAV_LINKS = [
    { href: '/', label: 'Accueil' },
    { href: '/articles', label: 'Articles' },
    { href: '/khalifes', label: 'Khalifes' },
    { href: '/bibliotheque', label: 'Bibliothèque' },
    { href: '/calendrier', label: 'Calendrier' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact' },
];

export const ADMIN_NAV_LINKS = [
    { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/admin/articles', label: 'Articles', icon: 'FileText' },
    { href: '/admin/khalifes', label: 'Khalifes', icon: 'Users' },
    { href: '/admin/evenements', label: 'Événements', icon: 'Calendar' },
    { href: '/admin/khassidas', label: 'Khassidas', icon: 'BookOpen' },
    { href: '/admin/categories', label: 'Catégories', icon: 'Tags' },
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
    email: 'contact@mouridisme.info',
    phone: '+221 33 XXX XX XX',
    address: 'Touba, Sénégal',
};

export interface MourideEvent {
    name: string;
    hijriDay: number;
    hijriMonth: number; // 1-12
    description: string;
}

export const MOURIDE_EVENTS: MourideEvent[] = [
    { name: 'Magal de Porokhane', hijriDay: 6, hijriMonth: 7, description: 'Hommage à Sokhna Mame Diarra Bousso.' }, // Passed in Jan 2026
    { name: 'Kazu Rajab', hijriDay: 27, hijriMonth: 7, description: 'Naissance de Serigne Fallou Mbacké.' }, // Passed in Jan 2026
    { name: 'Début du Ramadan', hijriDay: 1, hijriMonth: 9, description: 'Début du mois béni du jeûne et de la révélation du Coran.' },
    { name: 'Laylatul Qadr', hijriDay: 27, hijriMonth: 9, description: 'Nuit du Destin (Ramadan).' },
    { name: 'Korité (Aïd el-Fitr)', hijriDay: 1, hijriMonth: 10, description: 'Célébration de la fin du Ramadan.' },
    { name: 'Tabaski (Aïd el-Kebir)', hijriDay: 10, hijriMonth: 12, description: 'Fête du sacrifice.' },
    { name: 'Tamkharit', hijriDay: 10, hijriMonth: 1, description: 'Achoura, jour de bienfaits et de partages.' },
    { name: 'Grand Magal de Touba', hijriDay: 18, hijriMonth: 2, description: 'Départ en exil de Cheikh Ahmadou Bamba.' },
    { name: 'Gamou (Mawlid)', hijriDay: 12, hijriMonth: 3, description: 'Naissance du Prophète Mouhamed (PSL).' },
];
