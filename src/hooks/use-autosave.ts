"use client";

import { useEffect, useRef } from "react";

export function useAutosave<T>(
  value: T,
  onSave: (value: T) => Promise<void>,
  delay = 800
) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirst = useRef(true);
  const onSaveRef = useRef(onSave);

  useEffect(() => {
    onSaveRef.current = onSave;
  }, [onSave]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      onSaveRef.current(value);
    }, delay);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [value, delay]);
}
