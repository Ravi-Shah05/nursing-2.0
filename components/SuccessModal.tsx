'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X, MessageCircle } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  /** Optional WhatsApp link (with prefilled text) so the enquiry reaches the office instantly. */
  whatsappHref?: string;
};

export default function SuccessModal({
  open,
  onClose,
  title = 'Message Sent!',
  message = 'Thank you for reaching out. Our admissions counselor will contact you within 24 hours.',
  whatsappHref,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10 text-center"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-medical-light flex items-center justify-center"
            >
              <CheckCircle2 className="w-10 h-10 text-medical-primary" />
            </motion.div>

            <h3 id="success-title" className="text-3xl font-bold text-medical-dark mb-3">{title}</h3>
            <p className="text-slate-500 leading-relaxed mb-8">{message}</p>

            <div className="flex flex-col gap-3">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent hover:bg-accent-dark text-medical-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-5 h-5" /> Also send on WhatsApp
                </a>
              )}
              <button
                onClick={onClose}
                className="w-full bg-medical-primary hover:bg-medical-dark text-white py-4 rounded-2xl font-bold transition-all"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
