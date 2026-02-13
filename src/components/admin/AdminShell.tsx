'use client';

import { AdminSidebar } from './AdminSidebar';
import { AdminTopbar } from './AdminTopbar';

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <AdminSidebar />
      </div>
      <div className="flex-1 flex flex-col">
        <AdminTopbar />
        <main className="flex-1 p-4 sm:p-6 bg-muted/30">{children}</main>
      </div>
    </div>
  );
}
