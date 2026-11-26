import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-12">
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-5 w-full max-w-xl" />
        <div className="grid gap-6 pt-4 md:grid-cols-3">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-44 w-full rounded-2xl" />
        </div>
      </div>
    </Container>
  );
}
