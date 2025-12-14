import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js"; // if your app is in app.js

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
