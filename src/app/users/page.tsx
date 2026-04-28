import { ProtectedShell } from '@/components/ProtectedShell';
import { PageHeader } from '@/components/PageHeader';
import { UserManager } from '@/components/UserManager';
import { Users } from "lucide-react";

export default function UsersPage() {
  return (
    <ProtectedShell>
      <PageHeader title="Users" icon={<Users />} />
      <UserManager />
    </ProtectedShell>
  );
}
