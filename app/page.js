import Site from "@/components/Site";
import services from "@/data/services.json";
import packages from "@/data/packages.json";
import reviews from "@/data/reviews.json";
import articles from "@/data/articles.json";
import site from "@/data/site.json";

export default function HomePage() {
  return <Site services={services} packages={packages} reviews={reviews} articles={articles} site={site} />;
}
