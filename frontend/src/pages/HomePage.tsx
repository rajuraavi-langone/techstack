import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { CourseExplorationSection } from '../components/sections/CourseExplorationSection';
import { CorporateTrainingSection } from '../components/sections/CorporateTrainingSection';
import { IndustryArticleSection } from '../components/sections/IndustryArticleSection';
import { TrendingCoursesSection } from '../components/sections/TrendingCoursesSection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';
import { LearningJourneySection } from '../components/sections/LearningJourneySection';
import { SuccessShowcaseSection } from '../components/sections/SuccessShowcaseSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { PreFooterCtaSection } from '../components/sections/PreFooterCtaSection';

interface HomePageProps {
  onOpenEnquiry: (courseName?: string) => void;
  onOpenReview: () => void;
  onOpenArticle: () => void;
}

export function HomePage({
  onOpenEnquiry,
  onOpenReview,
  onOpenArticle,
}: HomePageProps) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash]);

  return (
    <main>
      <HeroSection onOpenEnquiry={() => onOpenEnquiry()} />
      <CourseExplorationSection />
      <TrendingCoursesSection onOpenEnquiry={(course) => onOpenEnquiry(course)} />
      <LearningJourneySection onOpenEnquiry={() => onOpenEnquiry()} />
      <WhyChooseSection />
      <SuccessShowcaseSection onOpenEnquiry={() => onOpenEnquiry()} />
      <TestimonialsSection onOpenReview={onOpenReview} />
      <CorporateTrainingSection />
      <IndustryArticleSection onReadArticle={onOpenArticle} />
      <ContactSection />
      <PreFooterCtaSection onOpenEnquiry={() => onOpenEnquiry()} />
    </main>
  );
}
