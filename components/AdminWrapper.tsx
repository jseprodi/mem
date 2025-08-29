'use client';

import { useAdmin } from '@/lib/admin-context';
import AdminLoginForm from './AdminLoginForm';
import AdminPortal from './AdminPortal';

export default function AdminWrapper({ children }: { children?: React.ReactNode }) {
  const { isAdmin } = useAdmin();

  if (!isAdmin) {
    return <AdminLoginForm />;
  }

  return <AdminPortal />;
}
