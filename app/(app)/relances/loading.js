import { Header } from '@/components/layout/Header';
import { RelancesSkeleton } from '@/components/ui/Skeletons';

export default function RelancesLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Relances" />
      <main className="flex-1 p-4 lg:p-8">
        <RelancesSkeleton />
      </main>
    </div>
  );
}
