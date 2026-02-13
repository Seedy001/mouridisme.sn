'use client';

import { useState } from 'react';
import { useContacts, useMarkContactAsRead, useDeleteContact } from '@/hooks/useContacts';
import { PageHeader } from '@/components/admin/PageHeader';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { DeleteDialog } from '@/components/admin/DeleteDialog';
import { ContactDetailDialog } from '@/components/admin/ContactDetailDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Eye, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Contact } from '@/types/database';

export default function ContactsAdminPage() {
  const { data: contacts, isLoading } = useContacts();
  const markAsRead = useMarkContactAsRead();
  const deleteContact = useDeleteContact();

  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleView = async (contact: Contact) => {
    setSelectedContact(contact);
    if (!contact.is_read) {
      try {
        await markAsRead.mutateAsync(contact.id);
      } catch {
        // silently fail for mark-as-read
      }
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteContact.mutateAsync(deleteId);
      toast.success('Message supprimé');
      setDeleteId(null);
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const columns: Column<Contact>[] = [
    { key: 'name', label: 'Nom' },
    { key: 'email', label: 'Email' },
    { key: 'subject', label: 'Objet', render: (c) => c.subject || '-' },
    {
      key: 'is_read',
      label: 'Statut',
      render: (c) => <StatusBadge status={c.is_read ? 'read' : 'unread'} />,
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (c) => new Date(c.created_at).toLocaleDateString('fr-FR'),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => handleView(c)}>
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(c.id)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  const unreadContacts = contacts?.filter((c) => !c.is_read) || [];

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  return (
    <div>
      <PageHeader title="Messages" description="Gérer les messages de contact" />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">Tous ({contacts?.length || 0})</TabsTrigger>
          <TabsTrigger value="unread">Non lus ({unreadContacts.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <DataTable columns={columns} data={contacts || []} searchKey="name" searchPlaceholder="Rechercher un contact..." />
        </TabsContent>
        <TabsContent value="unread" className="mt-4">
          <DataTable columns={columns} data={unreadContacts} searchKey="name" searchPlaceholder="Rechercher un contact..." />
        </TabsContent>
      </Tabs>

      <ContactDetailDialog
        contact={selectedContact}
        open={!!selectedContact}
        onOpenChange={(open) => !open && setSelectedContact(null)}
      />

      <DeleteDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteContact.isPending}
      />
    </div>
  );
}
