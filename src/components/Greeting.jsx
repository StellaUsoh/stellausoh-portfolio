'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Popular everyday greetings. Nigerian languages first, then the rest of Africa, then the world.
// The Hausa slot alternates between its two forms each time it comes round.
const greetings = [
  { text: 'Ẹ káàbọ̀', lang: 'yo' },               // Yoruba
  { text: 'Nnọọ', lang: 'ig' },                   // Igbo
  { text: ['Salamaleku', 'As-salamu alaykum'], lang: 'ha' }, // Hausa
  { text: 'How far', lang: 'pcm' },               // Nigerian Pidgin
  { text: 'Saladighi', lang: 'orx' },             // Oron
  { text: 'Abadie', lang: 'ibb' },                // Ibibio
  { text: 'Akwaaba', lang: 'tw' },                // Twi, Ghana
  { text: 'Mambo', lang: 'sw' },                  // Swahili
  { text: 'Sawubona', lang: 'zu' },               // Zulu
  { text: 'ሰላም', lang: 'am' },                    // Amharic
  { text: 'Salut', lang: 'fr' },                  // French
  { text: '¡Hola!', lang: 'es' },                 // Spanish
  { text: '안녕!', lang: 'ko' },                   // Korean
  { text: 'こんにちは', lang: 'ja' },               // Japanese
  { text: 'Bienvenue', lang: 'fr' },              // French
];

const INTERVAL_MS = 2400;

export function Greeting() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setStep((s) => s + 1), INTERVAL_MS);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const index = step % greetings.length;
  const round = Math.floor(step / greetings.length);
  const item = greetings[index];
  const text = Array.isArray(item.text) ? item.text[round % item.text.length] : item.text;

  return (
    <p className="font-display text-lg italic text-[#88051E] dark:text-[#FEF8C4]">
      {/* Screen readers hear one steady word instead of a new one every few seconds */}
      <span className="sr-only">Welcome</span>
      <span aria-hidden="true" className="relative inline-block min-h-[1.75rem]">
        {reduceMotion ? (
          <span lang="en">Welcome</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={step}
              lang={item.lang}
              className="inline-block"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </p>
  );
}
