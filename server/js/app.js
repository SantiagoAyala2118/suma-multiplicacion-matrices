import express from "express";
import cors from "cors";
import router from "./src/routes/index.routes.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use(
  cors({
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use("/api", router);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
