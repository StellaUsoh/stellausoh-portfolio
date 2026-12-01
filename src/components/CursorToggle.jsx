'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'cursor-style';

function BookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5.5 19V5.5A2 2 0 0 1 7.5 3.5h11v13h-11a2 2 0 0 0-2 2Z" />
      <path d="M5.5 19a2 2 0 0 0 2 2h11v-4.5" fill="none" />
      <path d="M9 7.5h6" fill="none" />
    </svg>
  );
}

function PointerIcon(props) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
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
      className="toggle-btn group hidden [@media(hover:hover)]:inline-flex"
    >
      {books ? <BookIcon className="h-6 w-6 fill-zinc-100 stroke-zinc-500 transition group-hover:stroke-zinc-700 dark:fill-zinc-700 dark:group-hover:stroke-zinc-400" /> : <PointerIcon className="h-6 w-6 fill-zinc-100 stroke-zinc-500 transition group-hover:stroke-zinc-700 dark:fill-zinc-700 dark:group-hover:stroke-zinc-400" />}
    </button>
  );
}
