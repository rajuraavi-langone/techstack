import { Calendar, Cloud } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { INDUSTRY_ARTICLE } from '../data/siteContent';

interface ArticleModalProps {
  open: boolean;
  onClose: () => void;
}

export function ArticleModal({ open, onClose }: ArticleModalProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={INDUSTRY_ARTICLE.headline}
      subtitle={`${INDUSTRY_ARTICLE.categoryLabel} • ${INDUSTRY_ARTICLE.publishedDate}`}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-[#EAF2FF] text-[#14233D]">
          <Cloud className="w-6 h-6 text-[#3B82F6] shrink-0" aria-hidden="true" />
          <div className="text-xs sm:text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            <span>Historical Milestone: {INDUSTRY_ARTICLE.publishedDate}</span>
          </div>
        </div>

        <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
          {INDUSTRY_ARTICLE.fullBody.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </ModalDialog>
  );
}
