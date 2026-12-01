'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'cursor-style';

function BookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 19.5V5.5A1.5 1.5 0 0 1 5.5 4H19v13H5.5A1.5 1.5 0 0 0 4 18.5v0A1.5 1.5 0 0 0 5.5 20H19" />
      <path d="M8 8h7" />
    </svg>
  );
}

function PointerIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 3.5 18.5 12l-5.6 1.3 3.1 6.3-2.4 1.2-3.1-6.3L6.5 18Z" />
    </svg>
  );
}

export default function CursorToggle() {
  const [mounted, setMounted] = useState(false);
  const [books, setBooks] = useState(true);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
    const useBooks = saved !== 'standard';
    setBooks(useBooks);
    document.documentElement.classList.toggle('cursor-books', useBooks);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const toggle = () => {
    const next = !books;
    setBooks(next);
    document.documentElement.classList.toggle('cursor-books', next);
    try { localStorage.setItem(STORAGE_KEY, next ? 'books' : 'standard'); } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!books}
      aria-label={books ? 'Use standard cursor' : 'Use book cursor'}
      title={books ? 'Use standard cursor' : 'Use book cursor'}
      className="toggle-btn hidden [@media(hover:hover)]:inline-flex"
    >
      {books ? <BookIcon className="h-5 w-5" /> : <PointerIcon className="h-5 w-5" />}
    </button>
  );
}
