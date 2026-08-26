import { getRecommendation } from "@/lib/data-source";
import { RecommendationView } from "@/components/dashboard/RecommendationView";

export default async function RecommendationPage() {
  const recommendation = await getRecommendation();
  return <RecommendationView recommendation={recommendation} />;
}
