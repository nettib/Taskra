import app from "./app";
import connectToDB from "./database/mongodb";
import { PORT } from "./config/env";

connectToDB(() => {
  app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
  });
});
