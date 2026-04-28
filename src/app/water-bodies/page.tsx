import { ProtectedShell } from '@/components/ProtectedShell';
import { PageHeader } from '@/components/PageHeader';
import { WaterBodyManager } from '@/components/WaterBodyManager';
import { Droplets } from "lucide-react";

export default function WaterBodiesPage() {
  return (
    <ProtectedShell>
      <PageHeader title="Water bodies" icon={<Droplets />}/>
      <WaterBodyManager />
    </ProtectedShell>
  );
}
