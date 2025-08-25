import express    from "express";
import cors       from "cors";
import authRoutes from "./routes/auth";
import itemRoutes from "./routes/items";

const  app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, name: "API Demo" }));
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));