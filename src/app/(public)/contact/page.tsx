import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez l\'équipe de Mouridisme.SN pour toute question, suggestion ou collaboration. Nous sommes basés à Touba, Sénégal.',
  openGraph: {
    title: 'Contactez Mouridisme.SN',
    description:
      'Contactez l\'équipe de Mouridisme.SN pour toute question ou suggestion.',
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
