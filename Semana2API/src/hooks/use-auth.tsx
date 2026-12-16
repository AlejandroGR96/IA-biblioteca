import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export interface ReaderProfile {
  id: string;
  full_name: string;
  username: string;
}

export type AuthTab = "login" | "register";

interface AuthContextValue {
  ready: boolean;
  session: Session | null;
  user: User | null;
  profile: ReaderProfile | null;
  authDialogOpen: boolean;
  authTab: AuthTab;
  openAuth: (tab?: AuthTab) => void;
  setAuthDialogOpen: (open: boolean) => void;
  setAuthTab: (tab: AuthTab) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>("login");

  useEffect(() => {
    // Single auth listener for the whole app.
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next);
      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        void queryClient.invalidateQueries({ queryKey: ["profile"] });
      }
      if (event === "SIGNED_OUT") {
        queryClient.removeQueries({ queryKey: ["profile"] });
      }
    });
    void supabase.auth.getSession().then(({ data: d }) => {
      setSession(d.session);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  const user = session?.user ?? null;

  const profileQuery = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<ReaderProfile | null> => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, username")
        .eq("id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const openAuth = useCallback((tab: AuthTab = "login") => {
    setAuthTab(tab);
    setAuthDialogOpen(true);
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      session,
      user,
      profile: profileQuery.data ?? null,
      authDialogOpen,
      authTab,
      openAuth,
      setAuthDialogOpen,
      setAuthTab,
      signOut,
    }),
    [ready, session, user, profileQuery.data, authDialogOpen, authTab, openAuth, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

/** Display name for the signed-in reader, falling back to the email prefix. */
export function readerHandle(profile: ReaderProfile | null, user: User | null): string {
  if (profile?.username) return profile.username;
  return user?.email?.split("@")[0] ?? "lector";
}
