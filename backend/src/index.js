import "dotenv/config";
import app from "./app.js";

app.listen(process.env.PORT || 5000, () => {
  console.log(`app is listening on ${process.env.PORT}`);
});
