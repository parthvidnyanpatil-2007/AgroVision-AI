import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function DiseaseDetectionLoading() {
  return (
    <Container className="py-12">
      <Skeleton className="h-8 w-72" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Skeleton className="h-96 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    </Container>
  );
}
