import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { ReviewModal } from './components/ReviewModal';
import { ArticleModal } from './components/ArticleModal';
import { FloatingQuickCta } from './components/FloatingQuickCta';
import { HomePage } from './pages/HomePage';

const CourseDetailPage = lazy(() =>
  import('./pages/CourseDetailPage').then((m) => ({
    default: m.CourseDetailPage,
  })),
);

export function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryCourse, setEnquiryCourse] = useState<string | undefined>(
    undefined,
  );
  const [reviewOpen, setReviewOpen] = useState(false);
  const [articleOpen, setArticleOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const handleOpenEnquiry = (courseName?: string) => {
    setEnquiryCourse(courseName);
    setEnquiryOpen(true);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar onOpenEnquiry={handleOpenEnquiry} />

        <div className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-[#0B1220] text-blue-200 text-sm font-medium">
                Loading StackSoul...
              </div>
            }
          >
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onOpenEnquiry={handleOpenEnquiry}
                    onOpenReview={() => setReviewOpen(true)}
                    onOpenArticle={() => setArticleOpen(true)}
                  />
                }
              />
              <Route
                path="/courses/:slug"
                element={<CourseDetailPage onOpenEnquiry={handleOpenEnquiry} />}
              />
              <Route
                path="*"
                element={
                  <HomePage
                    onOpenEnquiry={handleOpenEnquiry}
                    onOpenReview={() => setReviewOpen(true)}
                    onOpenArticle={() => setArticleOpen(true)}
                  />
                }
              />
            </Routes>
          </Suspense>
        </div>

        <Footer onOpenChat={() => setChatOpen(true)} />
        <FloatingQuickCta
          onOpenEnquiry={() => handleOpenEnquiry()}
          chatOpen={chatOpen}
          onToggleChat={setChatOpen}
        />

        <EnquiryModal
          open={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          defaultCourse={enquiryCourse}
        />
        <ReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)} />
        <ArticleModal
          open={articleOpen}
          onClose={() => setArticleOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
