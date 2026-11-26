import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function AssistantLoading() {
  return (
    <Container className="py-12">
      <Skeleton className="h-8 w-72" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <Skeleton className="h-[500px] rounded-2xl lg:col-span-4" />
        <Skeleton className="h-[500px] rounded-2xl lg:col-span-8" />
      </div>
    </Container>
  );
}
