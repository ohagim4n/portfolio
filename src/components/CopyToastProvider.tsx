"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface CopyToastContextValue {
  showToast: () => void;
}

const CopyToastContext = createContext<CopyToastContextValue>({
  showToast: () => {},
});

export function useCopyToast() {
  return useContext(CopyToastContext);
}

export function CopyToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(true);
    timerRef.current = setTimeout(() => {
      setVisible(false);
    }, 2000);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <CopyToastContext.Provider value={{ showToast }}>
      {children}
      {/* Subtle Clipboard Toast Notification */}
      <div
        id="copyToast"
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 ${
          visible ? "opacity-100 translate-y-0" : "translate-y-4 opacity-0"
        } pointer-events-none z-[1005] flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#11111a]/95 backdrop-blur-md border border-[#a855f7]/45 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)] text-xs font-medium text-[#fafafa] transition-all duration-300`}
      >
        <svg
          className="w-4 h-4 text-emerald-400 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          ></path>
        </svg>
        <span>Email copied to clipboard</span>
      </div>
    </CopyToastContext.Provider>
  );
}
