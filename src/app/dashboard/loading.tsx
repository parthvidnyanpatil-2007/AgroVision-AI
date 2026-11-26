import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function DashboardLoading() {
  return (
    <Container className="py-10">
      <div className="grid gap-8 lg:grid-cols-12">
        <Skeleton className="hidden h-[500px] rounded-2xl lg:col-span-3 lg:block" />
        <div className="space-y-6 lg:col-span-9">
          <Skeleton className="h-32 rounded-2xl" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
          </div>
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      </div>
    </Container>
  );
}
