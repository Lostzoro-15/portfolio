import { useEffect, useState } from 'react';

interface RotatingTextProps {
  roles: string[];
}

/** Typewriter that types, pauses, deletes and moves to the next role. */
export default function RotatingText({ roles }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduceMotion || roles.length === 0) return;
    const full = roles[index % roles.length];

    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1600; // pause on a finished role
    if (deleting && text === '') delay = 350;

    const timer = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, roles, reduceMotion]);

  if (roles.length === 0) return null;

  return (
    <span>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">
        {reduceMotion ? roles[0] : text}
        {!reduceMotion && <span className="typing-caret" />}
      </span>
    </span>
  );
}