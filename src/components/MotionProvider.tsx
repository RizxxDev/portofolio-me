"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "motion/react";

interface LoaderContextValue {
  hasPlayed: boolean;
  markPlayed: () => void;
}

const LoaderContext = createContext<LoaderContextValue>({
  hasPlayed: false,
  markPlayed: () => {},
});

export function useLoaderSession() {
  return useContext(LoaderContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [hasPlayed, setHasPlayed] = useState(false);

  const markPlayed = useCallback(() => {
    setHasPlayed(true);
  }, []);

  const value = useMemo(
    () => ({ hasPlayed, markPlayed }),
    [hasPlayed, markPlayed]
  );

  return (
    <MotionConfig reducedMotion="user">
      <LoaderContext.Provider value={value}>{children}</LoaderContext.Provider>
    </MotionConfig>
  );
}
