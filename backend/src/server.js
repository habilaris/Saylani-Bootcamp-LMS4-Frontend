import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/database.js";
import { seedInitialAdmin } from "./services/adminSeed.service.js";
import { env } from "./config/env.js";
import app from "./app.js";

async function startServer() {
  try {
    const PORT = env.PORT;
    await connectDB();
    await seedInitialAdmin();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} `);
    });
  } catch (error) {
    console.log(error);
  }
}

if (process.env.NODE_ENV !== "production") {
  startServer().catch((err) => {
    console.error("Server failed to start:", err);
    process.exit(1);
  });
}

export default app;
