import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function CropRecommendationLoading() {
  return (
    <Container className="py-12">
      <Skeleton className="h-8 w-72" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <Skeleton className="h-[460px] w-full rounded-2xl lg:col-span-5" />
        <Skeleton className="h-[460px] w-full rounded-2xl lg:col-span-7" />
      </div>
    </Container>
  );
}
