import { Header } from '@/components/layout/Header';
import { DetailSkeleton } from '@/components/ui/Skeletons';

export default function DetailLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Détail du Prospect" />
      <main className="flex-1 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <DetailSkeleton />
        </div>
      </main>
    </div>
  );
}
