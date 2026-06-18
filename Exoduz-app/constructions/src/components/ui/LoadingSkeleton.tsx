import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse bg-gray-200 rounded", className)}></div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100">
      <Skeleton className="h-48 w-full rounded-xl mb-6" />
      <Skeleton className="h-6 w-3/4 mb-4" />
      <Skeleton className="h-4 w-1/2 mb-8" />
      <div className="space-y-3">
        <div className="flex justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-10" />
        </div>
        <Skeleton className="h-3 w-full rounded-full" />
      </div>
      <Skeleton className="h-12 w-full rounded-xl mt-8" />
    </div>
  );
}
