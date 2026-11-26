import { Container } from "@/components/layout";
import { Skeleton } from "@/components/ui";

export default function WeatherLoading() {
  return (
    <Container className="py-12">
      <Skeleton className="h-8 w-72" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <Skeleton className="mt-8 h-32 w-full rounded-2xl" />
      <Skeleton className="mt-6 h-72 w-full rounded-2xl" />
    </Container>
  );
}
