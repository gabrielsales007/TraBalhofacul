import express from "express";
import cors from "cors";
import { userRouter } from "./routes/userRoutes";
import { postRouter } from "./routes/postRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/users", userRouter);
app.use("/posts", postRouter);

export default app;
