import Link from 'next/link';
import { SITE_CONFIG, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import { Facebook, Twitter, Youtube, Instagram, Heart } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-muted/30 pt-16 pb-8 border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <span className="font-serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-mouride-green to-mouride-gold">
                                {SITE_CONFIG.name}
                            </span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            {SITE_CONFIG.description}
                        </p>
                        <div className="flex items-center gap-4">
                            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-mouride-green transition-colors">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </a>
                            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-mouride-green transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </a>
                            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-red-600 transition-colors">
                                <Youtube className="h-5 w-5" />
                                <span className="sr-only">YouTube</span>
                            </a>
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-pink-600 transition-colors">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Navigation</h3>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-muted-foreground hover:text-mouride-gold transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-border group-hover:bg-mouride-gold transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Découvrir</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/khalifes" className="text-muted-foreground hover:text-mouride-gold transition-colors">
                                    Les Khalifes
                                </Link>
                            </li>
                            <li>
                                <Link href="/articles?category=histoire" className="text-muted-foreground hover:text-mouride-gold transition-colors">
                                    Histoire de Touba
                                </Link>
                            </li>
                            <li>
                                <Link href="/articles?category=khassida" className="text-muted-foreground hover:text-mouride-gold transition-colors">
                                    Les Khassidas
                                </Link>
                            </li>
                            <li>
                                <Link href="/bibliotheque" className="text-muted-foreground hover:text-mouride-gold transition-colors">
                                    Bibliothèque PDF
                                </Link>
                            </li>
                            <li>
                                <Link href="/medias" className="text-muted-foreground hover:text-mouride-gold transition-colors">
                                    Galerie Multimédia
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-4 text-foreground">Contact</h3>
                        <address className="not-italic text-muted-foreground space-y-3">
                            <p>Dakar, Sénégal</p>
                            <p>
                                <a href="mailto:contact@mouridisme.info" className="hover:text-mouride-green transition-colors">
                                    contact@mouridisme.info
                                </a>
                            </p>
                            <p>
                                +221 773882984
                            </p>
                        </address>
                        <div className="mt-6 p-4 bg-mouride-green/5 rounded-lg border border-mouride-green/10">
                            <p className="text-xs text-muted-foreground">
                                "Travaille comme si tu ne devais jamais mourir, et prie comme si tu devais mourir demain."
                            </p>
                            <p className="text-xs font-semibold text-mouride-green mt-2">— Cheikh Ahmadou Bamba</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>© {currentYear} {SITE_CONFIG.name}. Tous droits réservés.</p>
                    <div className="flex items-center gap-1">
                        <span>Fait avec</span>
                        <Heart className="h-3 w-3 text-red-500 fill-red-500" />
                        <span>par les disciples Mourides</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
