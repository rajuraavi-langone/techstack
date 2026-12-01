import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ALL_COURSES, BRAND } from '../data/siteContent';
import { TechIcon } from './TechIcon';

interface NavbarProps {
  onOpenEnquiry: (courseName?: string) => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCoursesOpen(false);
  }, [location.pathname, location.hash]);

  const handleHomeClick = () => {
    setMobileOpen(false);
    setCoursesOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSectionNav = (hash: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${hash}`);
  };

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm text-[#172033]'
          : 'bg-[#0B1220]/80 backdrop-blur-md border-b border-white/10 text-white'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-lg"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white p-0.5 shadow-sm overflow-hidden border border-slate-200/70">
            <img
              src="/stacksoul-logo.jpg"
              alt="StackSoul logo"
              className="w-full h-full object-contain rounded-lg"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-lg tracking-tight">
              {BRAND.name}
            </span>
            <span
              className={`text-[11px] font-medium tracking-wider uppercase ${
                solidHeader ? 'text-slate-500' : 'text-blue-200/80'
              }`}
            >
              Get Skilled
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            onClick={handleHomeClick}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              solidHeader
                ? 'hover:bg-slate-100 text-[#172033]'
                : 'hover:bg-white/10 text-white/90 hover:text-white'
            }`}
          >
            Home
          </Link>

          {/* Courses Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCoursesOpen(true)}
            onMouseLeave={() => setCoursesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={coursesOpen}
              aria-haspopup="true"
              onClick={() => setCoursesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                solidHeader
                  ? 'hover:bg-slate-100 text-[#172033]'
                  : 'hover:bg-white/10 text-white/90 hover:text-white'
              }`}
            >
              Courses
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  coursesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {coursesOpen && (
              <div className="absolute left-0 top-full pt-2 w-80">
                <div className="rounded-2xl bg-white text-[#172033] shadow-xl border border-slate-200/90 p-2">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    All Training Programs
                  </div>
                  <ul className="space-y-0.5">
                    {ALL_COURSES.map((course) => (
                      <li key={course.slug}>
                        <Link
                          to={`/courses/${course.slug}`}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#EAF2FF]/70 transition-colors group"
                        >
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EAF2FF] text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                            <TechIcon iconKey={course.iconKey} className="w-4 h-4" />
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-[#0B1220]">
                              {course.courseTitle}
                            </div>
                            <div className="text-xs text-slate-500">
                              {course.shortTitle}
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSectionNav('why-choose')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              solidHeader
                ? 'hover:bg-slate-100 text-[#172033]'
                : 'hover:bg-white/10 text-white/90 hover:text-white'
            }`}
          >
            Get Skilled
          </button>

          <button
            type="button"
            onClick={() => handleSectionNav('corporate-training')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              solidHeader
                ? 'hover:bg-slate-100 text-[#172033]'
                : 'hover:bg-white/10 text-white/90 hover:text-white'
            }`}
          >
            Corporate Training
          </button>

          <button
            type="button"
            onClick={() => handleSectionNav('contact')}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              solidHeader
                ? 'hover:bg-slate-100 text-[#172033]'
                : 'hover:bg-white/10 text-white/90 hover:text-white'
            }`}
          >
            Contact
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer"
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${
            solidHeader ? 'hover:bg-slate-100' : 'hover:bg-white/10'
          }`}
        >
          {mobileOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pb-6 pt-2 text-[#172033] max-h-[80dvh] overflow-y-auto">
          <div className="space-y-1">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="block px-3 py-2.5 rounded-xl text-base font-medium hover:bg-slate-100"
            >
              Home
            </Link>
            <div className="px-3 py-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Courses
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {ALL_COURSES.map((course) => (
                  <Link
                    key={course.slug}
                    to={`/courses/${course.slug}`}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#F7F9FC] hover:bg-[#EAF2FF] text-sm font-medium text-[#0B1220]"
                  >
                    <TechIcon
                      iconKey={course.iconKey}
                      className="w-4 h-4 text-[#3B82F6]"
                    />
                    {course.courseTitle}
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSectionNav('why-choose')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium hover:bg-slate-100"
            >
              Get Skilled
            </button>
            <button
              type="button"
              onClick={() => handleSectionNav('corporate-training')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium hover:bg-slate-100"
            >
              Corporate Training
            </button>
            <button
              type="button"
              onClick={() => handleSectionNav('contact')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium hover:bg-slate-100"
            >
              Contact
            </button>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3 rounded-xl bg-[#3B82F6] text-white font-semibold text-base"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
