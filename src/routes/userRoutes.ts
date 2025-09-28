import { Router } from "express";
import {
  getUserById,
  getUserByAgeRange,
  putUserController
} from "../controller/userController";

export const userRouter = Router();

userRouter.get("/age-range", getUserByAgeRange);
userRouter.get("/:id", getUserById);
userRouter.put("/:id", putUserController);
