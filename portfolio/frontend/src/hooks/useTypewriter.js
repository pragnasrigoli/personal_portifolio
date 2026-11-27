import { useEffect, useState } from 'react';

export const useTypewriter = (words = [], typingSpeed = 80, deletingSpeed = 45, pauseMs = 1600) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeWords = words.length > 0 ? words : ['Full Stack Developer'];
  const currentWord = safeWords[index % safeWords.length];

  useEffect(() => {
    if (!currentWord) return undefined;

    if (!isDeleting && subIndex === currentWord.length) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % safeWords.length);
      return undefined;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, currentWord, safeWords.length, typingSpeed, deletingSpeed, pauseMs]);

  return currentWord.substring(0, subIndex);
};
