import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 420;
      setVisible((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onScrollTop}
      aria-label="Back to top"
      className={`group fixed right-4 bottom-20 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#790B13]/30 bg-[#FFF0DC]/95 text-[#790B13] shadow-[0_10px_24px_-8px_rgba(43,20,22,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#790B13] hover:text-[#FFF0DC] active:scale-95 sm:right-6 sm:bottom-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13] ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-12"
        aria-hidden="true"
      />
    </button>
  );
}
