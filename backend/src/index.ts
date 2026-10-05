import "dotenv/config";
import app from "./app.js";
import prisma from "./db/prisma.js";

const PORT = process.env.PORT || 5000;

prisma
  .$connect()
  .then(() => {
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`App is listening on ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
