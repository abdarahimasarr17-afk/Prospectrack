import { Header } from '@/components/layout/Header';
import { PipelineSkeleton } from '@/components/ui/Skeletons';

export default function ProspectsLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Prospects" />
      <main className="flex-1 p-8 overflow-hidden flex flex-col">
        <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col">
          <PipelineSkeleton />
        </div>
      </main>
    </div>
  );
}
