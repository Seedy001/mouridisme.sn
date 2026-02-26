'use client';

import { ContactForm } from '@/components/contact/ContactForm';
import { Mail, MapPin, Phone, Clock, Facebook, Twitter, Linkedin, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPageClient() {
    return (
        <div className="min-h-screen bg-muted/10">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-mouride-green to-teal-800 text-white py-20 md:py-28 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/patterns/topographic.svg')] opacity-10" />
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contactez-nous</h1>
                    <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
                        Vous avez une question, une suggestion ou souhaitez contribuer ? N'hésitez pas à nous écrire.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24 -mt-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Contact Info (Left) */}
                        <div className="lg:col-span-5 space-y-8">
                            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border/50">
                                <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3">
                                    <MessageSquare className="h-6 w-6 text-mouride-gold" />
                                    Informations
                                </h3>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <MapPin className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Adresse</h4>
                                            <p className="text-muted-foreground mt-1">
                                                Grande Mosquée de Touba,<br />
                                                Touba, Sénégal
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Mail className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Email</h4>
                                            <p className="text-muted-foreground mt-1">
                                                contact@mouridisme.info<br />
                                                support@mouridisme.info
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Phone className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Téléphone</h4>
                                            <p className="text-muted-foreground mt-1">
                                                +221 33 000 00 00<br />
                                                +221 77 000 00 00
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                            <Clock className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Heures d'ouverture</h4>
                                            <p className="text-muted-foreground mt-1">
                                                Lundi - Vendredi: 9h - 18h<br />
                                                Samedi: 9h - 14h
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Socials */}
                            <div className="bg-mouride-gold/10 rounded-2xl p-8 text-center">
                                <h3 className="font-bold text-lg mb-4">Suivez-nous sur les réseaux</h3>
                                <div className="flex justify-center gap-4">
                                    <Button variant="outline" size="icon" className="rounded-full bg-white hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors">
                                        <Facebook className="h-5 w-5" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="rounded-full bg-white hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-colors">
                                        <Twitter className="h-5 w-5" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="rounded-full bg-white hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-colors">
                                        <Linkedin className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form (Right) */}
                        <div className="lg:col-span-7">
                            <ContactForm />
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
