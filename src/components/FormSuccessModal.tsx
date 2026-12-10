import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export interface SuccessModalInfo {
  title: string;
  message: string;
  refId?: string;
}

interface FormSuccessModalProps {
  info: SuccessModalInfo | null;
  onClose: () => void;
}

export default function FormSuccessModal({ info, onClose }: FormSuccessModalProps) {
  useEffect(() => {
    if (!info) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-success-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white border border-sky-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-1.5 bg-gradient-to-r from-[#005CFC] via-[#008CE6] to-[#13A0DC]"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation"
          className="absolute top-4 right-4 w-8 h-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-sky-50 inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="p-7 sm:p-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-[#008CE6]">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>

          <h3
            id="form-success-title"
            className="mt-4 font-display text-xl sm:text-2xl font-bold text-slate-900"
          >
            {info.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {info.message}
          </p>

          {info.refId && (
            <p className="mt-3 inline-block px-3 py-1 rounded-full bg-[#F0F8FF] border border-sky-200 text-xs font-semibold text-[#005A9C] tabular-nums">
              Reference: {info.refId}
            </p>
          )}

          <div className="mt-6">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-w-[140px] px-7 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
