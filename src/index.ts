import app from "./app";
import { getRedisClient } from "./lib/redis";
const port = process.env.PORT || 3000;

async function main() {
  try {
    try {
      await getRedisClient();
    } catch (err) {
      console.error("Redis not available:", err);
    }

    app.listen(port, () => {
      console.log(`[server]: Server is running at http://localhost:${port}`);
      console.log(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    console.error("Server error:", error);
  }
}

main();
