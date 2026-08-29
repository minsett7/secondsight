import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api, getUserId, setUserId } from "./api";
import type { AppState, Listing } from "./types";

type StoreCtx = {
  state: AppState;
  error: string | null;
  refresh: () => Promise<void>;
  switchTo: (id: string) => Promise<void>;
  listItem: (input: Omit<Listing, "id" | "sold" | "createdAt" | "sellerId">) => Promise<void>;
  chat: (listingId: string, text: string) => Promise<void>;
  request: (listingId: string) => Promise<void>;
  approve: (dealId: string) => Promise<void>;
  cancel: (dealId: string) => Promise<void>;
  confirm: (dealId: string, code: string) => Promise<boolean>;
  demoChat: (listingId: string) => Promise<void>;
  rate: (listingId: string) => Promise<AppState>;
  reset: () => Promise<void>;
};

const Ctx = createContext<StoreCtx | null>(null);

const empty: AppState = {
  currentUserId: "u_buyer",
  users: [],
  listings: [],
  messages: [],
  deals: [],
  ratings: {},
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(empty);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setState(await api.state());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Cannot reach API");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const switchTo = useCallback(async (id: string) => {
    setUserId(id);
    setState(await api.state());
  }, []);

  const listItem = useCallback(async (input: Omit<Listing, "id" | "sold" | "createdAt" | "sellerId">) => {
    setState(await api.createListing(input));
  }, []);

  const chat = useCallback(async (listingId: string, text: string) => {
    setState(await api.sendMessage(listingId, text));
    window.setTimeout(() => void refresh(), 1600);
  }, [refresh]);

  const request = useCallback(async (listingId: string) => {
    setState(await api.request(listingId));
    window.setTimeout(() => void refresh(), 1600);
  }, [refresh]);

  const approve = useCallback(async (dealId: string) => {
    setState(await api.approve(dealId));
  }, []);

  const cancel = useCallback(async (dealId: string) => {
    setState(await api.cancel(dealId));
  }, []);

  const confirm = useCallback(async (dealId: string, code: string) => {
    try {
      setState(await api.confirm(dealId, code));
      return true;
    } catch {
      return false;
    }
  }, []);

  const demoChat = useCallback(async (listingId: string) => {
    setState(await api.demoChat(listingId));
    window.setTimeout(() => void refresh(), 1600);
  }, [refresh]);

  const rate = useCallback(async (listingId: string) => {
    const next = await api.rate(listingId);
    setState(next);
    return next;
  }, []);

  const reset = useCallback(async () => {
    setUserId("u_buyer");
    setState(await api.reset());
  }, []);

  const value = useMemo(
    () => ({
      state: { ...state, currentUserId: getUserId() },
      error,
      refresh,
      switchTo,
      listItem,
      chat,
      request,
      approve,
      cancel,
      confirm,
      demoChat,
      rate,
      reset,
    }),
    [
      state,
      error,
      refresh,
      switchTo,
      listItem,
      chat,
      request,
      approve,
      cancel,
      confirm,
      demoChat,
      rate,
      reset,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore needs StoreProvider");
  return ctx;
}
