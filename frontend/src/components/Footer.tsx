import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ALL_COURSES, BRAND } from '../data/siteContent';

interface FooterProps {
  onOpenChat?: () => void;
}

export function Footer({ onOpenChat }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white p-0.5 shadow-sm overflow-hidden">
                <img
                  src="/stacksoul-logo.jpg"
                  alt="StackSoul logo"
                  className="w-full h-full object-contain rounded-lg"
                />
              </span>
              <span className="font-display font-bold text-lg text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Get Skilled. Master Your Passion. Widely researched, cherry picked
              and industry approved IT courses with real-time projects and
              online batches.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#14233D] border border-blue-500/20 text-xs font-medium text-blue-200">
              3000+ Trained and 2000+ Got Better Jobs
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackSoul on LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#14233D] hover:bg-[#3B82F6] border border-white/10 text-slate-200 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackSoul on Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#14233D] hover:bg-[#3B82F6] border border-white/10 text-slate-200 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenChat}
                aria-label="Chat with StackSoul on WhatsApp"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#14233D] hover:bg-emerald-600 border border-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Courses
            </h2>
            <ul className="space-y-2.5 text-sm">
              {ALL_COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="hover:text-[#3B82F6] transition-colors"
                  >
                    {course.courseTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="hover:text-[#3B82F6] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#why-choose"
                  className="hover:text-[#3B82F6] transition-colors"
                >
                  Get Skilled
                </Link>
              </li>
              <li>
                <Link
                  to="/#corporate-training"
                  className="hover:text-[#3B82F6] transition-colors"
                >
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link
                  to="/#testimonials"
                  className="hover:text-[#3B82F6] transition-colors"
                >
                  Student Testimonials
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="hover:text-[#3B82F6] transition-colors"
                >
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Online classes with batches • Real time projects, Interviews and Job Support</p>
        </div>
      </div>
    </footer>
  );
}
