import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SiteUIValue {
  minervaOpen: boolean;
  setMinervaOpen: (open: boolean) => void;
  cafeOpen: boolean;
  setCafeOpen: (open: boolean) => void;
}

const SiteUIContext = createContext<SiteUIValue | null>(null);

export function SiteUIProvider({ children }: { children: ReactNode }) {
  const [minervaOpen, setMinervaOpen] = useState(false);
  const [cafeOpen, setCafeOpen] = useState(false);
  const value = useMemo(
    () => ({ minervaOpen, setMinervaOpen, cafeOpen, setCafeOpen }),
    [minervaOpen, cafeOpen],
  );
  return <SiteUIContext.Provider value={value}>{children}</SiteUIContext.Provider>;
}

export function useSiteUI(): SiteUIValue {
  const ctx = useContext(SiteUIContext);
  if (!ctx) throw new Error("useSiteUI must be used inside SiteUIProvider");
  return ctx;
}
