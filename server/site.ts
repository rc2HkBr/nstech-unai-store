import { z } from "zod";
import fs from "fs";
import path from "path";
import { router, protectedProcedure, publicProcedure } from "./_core/trpc";

const settingsSchema = z.object({
  heroBannerUrl: z.string().optional(),
});

const settingsFilePath = path.join(process.cwd(), "server", "data", "site-settings.json");

function readSettings() {
  try {
    if (!fs.existsSync(settingsFilePath)) {
      return {};
    }
    const raw = fs.readFileSync(settingsFilePath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeSettings(settings: Record<string, unknown>) {
  const dir = path.dirname(settingsFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(settingsFilePath, JSON.stringify(settings, null, 2));
}

export const siteRouter = router({
  getSettings: publicProcedure.query(() => {
    const data = readSettings();
    return settingsSchema.parse(data);
  }),
  updateSettings: protectedProcedure
    .input(settingsSchema)
    .mutation(({ input }) => {
      const current = readSettings();
      const updated = { ...current, ...input };
      writeSettings(updated);
      return updated;
    }),
});
