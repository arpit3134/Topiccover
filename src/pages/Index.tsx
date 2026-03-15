import { HeroSection } from '../components/home/HeroSection';
import { FeaturedStories } from '../components/home/FeaturedStories';
import { CalculatorsSection } from '../components/home/CalculatorsSection';

export default function Index() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturedStories />
      <CalculatorsSection />
    </div>
  );
}
