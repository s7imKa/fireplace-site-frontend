import { HomePage } from "@/components/pages/HomePage";
import { getReviews } from "@/lib/reviews";

export default async function Home() {
  const reviews = await getReviews();
  return <HomePage reviews={reviews} />;
}
