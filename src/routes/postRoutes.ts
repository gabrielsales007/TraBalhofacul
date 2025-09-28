import { Router } from "express";
import {
  createPostController,
  patchPostController,
  deletePost  
} from "../controller/postController";

export const postRouter = Router();

postRouter.post("/", createPostController);
postRouter.patch("/:id", patchPostController);
postRouter.delete("/:id", deletePost);
