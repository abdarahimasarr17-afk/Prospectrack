import { Header } from '@/components/layout/Header';
import { DashboardSkeleton } from '@/components/ui/Skeletons';

export default function DashboardLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <DashboardSkeleton />
        </div>
      </main>
    </div>
  );
}
