'use client';

import { Badge } from '@/components/ui/badge';

type StatusType = 'published' | 'draft' | 'read' | 'unread' | 'active' | 'inactive';

const STATUS_CONFIG: Record<StatusType, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  published: { label: 'Publié', variant: 'default' },
  draft: { label: 'Brouillon', variant: 'secondary' },
  read: { label: 'Lu', variant: 'outline' },
  unread: { label: 'Non lu', variant: 'destructive' },
  active: { label: 'Actif', variant: 'default' },
  inactive: { label: 'Inactif', variant: 'secondary' },
};

export function StatusBadge({ status }: { status: StatusType }) {
  const config = STATUS_CONFIG[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
