import "dotenv/config";
import { seedCategories } from "../server/seed";

console.log("Starting manual seed...");
seedCategories().then(() => {
  console.log("Seed completed.");
  process.exit(0);
}).catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
