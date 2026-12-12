import { liveProvider } from "./live";

// True once RAILCORE_API_KEY is set. The key itself never leaves the server.
export const isLiveConfigured = () => Boolean(process.env.RAILCORE_API_KEY);

export const getProvider = () => liveProvider;
