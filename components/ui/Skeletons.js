import { Card } from './Card';

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i} className="p-6 h-32 bg-gray-100 border-none" />
      ))}
    </div>
  );
}

export function PipelineSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-220px)] animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex flex-col min-w-[280px] w-[280px] bg-gray-50 rounded-xl p-4 gap-4">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
          {[1, 2, 3].map(j => (
            <div key={j} className="h-24 bg-white rounded-lg shadow-sm w-full"></div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-pulse">
      <div className="p-4 border-b border-gray-200 bg-gray-50 h-14"></div>
      <div className="p-4 space-y-4">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-12 bg-gray-100 rounded w-full"></div>
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-pulse">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-64"></div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-96"></div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-80"></div>
      </div>
    </div>
  );
}

export function RelancesSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-pulse">
      <div className="space-y-4">
        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        {[1, 2].map(i => (
          <div key={i} className="h-24 bg-white rounded-xl border border-gray-200 shadow-sm w-full"></div>
        ))}
      </div>
      <div className="space-y-4">
        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        {[1, 2, 3].map(i => (
          <div key={i} className="h-24 bg-white rounded-xl border border-gray-200 shadow-sm w-full"></div>
        ))}
      </div>
    </div>
  );
}
