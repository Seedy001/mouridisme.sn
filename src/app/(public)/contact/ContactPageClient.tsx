'use client';

import { motion } from 'framer-motion';
import { ContactForm } from '@/components/contact/ContactForm';
import { Mail, MapPin, Phone, Clock, Facebook, Twitter, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPageClient() {
  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-mouride-green/25 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-mouride-green/10 to-mouride-teal/10 rounded-full blur-3xl opacity-50" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-block mb-5"
            >
              <div className="flex items-center gap-2 bg-mouride-green/10 dark:bg-mouride-green/20 text-mouride-green px-4 py-1.5 rounded-full border border-mouride-green/20">
                <div className="w-1.5 h-1.5 bg-mouride-green rounded-full animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Nous Contacter
                </span>
              </div>
            </motion.div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
              Parlons Ensemble
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Une question, une suggestion ou envie de contribuer ? Nous serions ravis de vous
              entendre
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Contact Info (Left) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-border/50 bg-card p-6"
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-mouride-green/10 flex items-center justify-center">
                    <Send className="h-5 w-5 text-mouride-green" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">Informations de Contact</h3>
                </div>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3.5 pb-4 border-b border-border/50 last:pb-0 last:border-b-0">
                    <div className="w-9 h-9 rounded-lg bg-mouride-green/10 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="h-4 w-4 text-mouride-green" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">Adresse</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Grande Mosquée de Touba
                        <br />
                        Touba, Sénégal
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5 pb-4 border-b border-border/50 last:pb-0 last:border-b-0">
                    <div className="w-9 h-9 rounded-lg bg-mouride-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Mail className="h-4 w-4 text-mouride-teal" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">Email</h4>
                      <p className="text-sm text-muted-foreground">
                        <a
                          href="mailto:contact@mouridisme.sn"
                          className="hover:text-mouride-green transition-colors"
                        >
                          contact@mouridisme.sn
                        </a>
                        <br />
                        <a
                          href="mailto:support@mouridisme.sn"
                          className="hover:text-mouride-green transition-colors"
                        >
                          support@mouridisme.sn
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5 pb-4 border-b border-border/50 last:pb-0 last:border-b-0">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Phone className="h-4 w-4 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">Téléphone</h4>
                      <p className="text-sm text-muted-foreground">
                        <a
                          href="tel:+22133000000"
                          className="hover:text-mouride-green transition-colors"
                        >
                          +221 33 000 00 00
                        </a>
                        <br />
                        <a
                          href="tel:+22177000000"
                          className="hover:text-mouride-green transition-colors"
                        >
                          +221 77 000 00 00
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-mouride-green/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="h-4 w-4 text-mouride-green" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-0.5">
                        Heures d'ouverture
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Lun - Ven: 9h - 18h
                        <br />
                        Sam: 9h - 14h
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="rounded-2xl border border-border/50 bg-gradient-to-br from-mouride-green/5 to-mouride-teal/5 p-6 text-center"
              >
                <h3 className="font-semibold text-foreground mb-4 text-sm">
                  Connectez-vous avec nous
                </h3>
                <div className="flex justify-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-lg h-10 w-10 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                  >
                    <Facebook className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-lg h-10 w-10 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all"
                  >
                    <Twitter className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-lg h-10 w-10 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all"
                  >
                    <Linkedin className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Contact Form (Right) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
