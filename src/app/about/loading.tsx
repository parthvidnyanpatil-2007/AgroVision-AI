import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function AboutLoading() {
  return (
    <Container className="py-12">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    </Container>
  );
}
