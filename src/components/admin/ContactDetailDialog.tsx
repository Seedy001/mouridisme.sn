'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Contact } from '@/types/database';

interface ContactDetailDialogProps {
  contact: Contact | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactDetailDialog({ contact, open, onOpenChange }: ContactDetailDialogProps) {
  if (!contact) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{contact.subject || 'Sans objet'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium text-muted-foreground">De</p>
              <p>{contact.name}</p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground">Email</p>
              <p>{contact.email}</p>
            </div>
            <div className="col-span-2">
              <p className="font-medium text-muted-foreground">Date</p>
              <p>{new Date(contact.created_at).toLocaleString('fr-FR')}</p>
            </div>
          </div>
          <div>
            <p className="font-medium text-muted-foreground text-sm mb-2">Message</p>
            <div className="rounded-md bg-muted p-4 text-sm whitespace-pre-wrap">
              {contact.message}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
