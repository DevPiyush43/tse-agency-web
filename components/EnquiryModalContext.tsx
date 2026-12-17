"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EnquiryForm } from "./EnquiryForm";

interface OpenEnquiryOptions {
  source?: string;
  preselectedService?: string;
  preselectedIndustry?: string;
}

interface EnquiryModalContextValue {
  openEnquiryModal: (options?: OpenEnquiryOptions) => void;
  closeEnquiryModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(
  null
);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error(
      "useEnquiryModal must be used inside EnquiryModalProvider"
    );
  }
  return ctx;
}

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<OpenEnquiryOptions>({});

  const openEnquiryModal = useCallback((opts: OpenEnquiryOptions = {}) => {
    setOptions(opts);
    setIsOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiryModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, closeEnquiryModal]);

  return (
    <EnquiryModalContext.Provider
      value={{ openEnquiryModal, closeEnquiryModal }}
    >
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Discuss a Project with TSE Agency"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeEnquiryModal}
              className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[16px] border border-warm-border bg-cream-card p-6 shadow-dropdown sm:p-8"
            >
              <button
                type="button"
                onClick={closeEnquiryModal}
                aria-label="Close enquiry modal"
                className="absolute right-4 top-4 rounded-lg p-2 text-ink-muted transition-colors hover:bg-peach/60 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>

              <EnquiryForm
                embedded
                source={options.source || "Modal – Discuss a Project"}
                defaultService={options.preselectedService}
                defaultIndustry={options.preselectedIndustry}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </EnquiryModalContext.Provider>
  );
}
