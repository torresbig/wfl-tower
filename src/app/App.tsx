import { Hero } from "./components/Hero";
import { ImageSlideshow } from "./components/ImageSlideshow";
import { FactsSection } from "./components/FactsSection";
import { CTASection } from "./components/CTASection";
import { VideoSection } from "./components/VideoSection";
import { InfoAccordion } from "./components/InfoAccordion";
import { StorySection } from "./components/StorySection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <StorySection />
      <ImageSlideshow />
      <FactsSection />
      <VideoSection variant="whatis" />
      <InfoAccordion />
      <CTASection variant="secondary" />
      <VideoSection variant="mission" />
      <CTASection variant="primary" />
      <Footer />
    </div>
  );
}
