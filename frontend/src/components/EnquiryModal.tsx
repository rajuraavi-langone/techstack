import { ModalDialog } from './ModalDialog';
import { EnquiryForm } from './EnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

export function EnquiryModal({ open, onClose, defaultCourse }: EnquiryModalProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={defaultCourse ? `Enquire: ${defaultCourse}` : 'Enquire Now'}
      subtitle="Online classes with batches • Real time projects, Interviews and Job Support"
    >
      <EnquiryForm defaultCourse={defaultCourse} compact />
    </ModalDialog>
  );
}
