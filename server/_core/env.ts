export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
};

export function assertForgeConfigured(options: { requireUrl?: boolean } = { requireUrl: true }) {
  if (options.requireUrl && (!ENV.forgeApiUrl || ENV.forgeApiUrl.trim().length === 0)) {
    throw new Error("Forge API URL not configured: set BUILT_IN_FORGE_API_URL");
  }
  if (!ENV.forgeApiKey || ENV.forgeApiKey.trim().length === 0) {
    throw new Error("Forge API key not configured: set BUILT_IN_FORGE_API_KEY");
  }
}

export function hasForgeKey(): boolean {
  return !!(ENV.forgeApiKey && ENV.forgeApiKey.trim().length > 0);
}
