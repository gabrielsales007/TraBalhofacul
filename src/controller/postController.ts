import { Request, Response } from "express";
import { findPostById, deletePostById } from "../business/postbusiness";

export const deletePost = (req: Request, res: Response) => {
  const postId = parseInt(req.params.id, 10);
  const userIdHeader = req.header("User-Id");

  if (Number.isNaN(postId)) {
    return res.status(400).json({ success: false, message: "ID do post invalido." });
  }

  if (!userIdHeader) {
    return res.status(401).json({ success: false, message: "Header User-Id e obrigatoorio." });
  }

  const userId = parseInt(userIdHeader, 10);

  const post = findPostById(postId);
  if (!post) {
    return res.status(404).json({ success: false, message: "Post não encontrado." });
  }

  if (post.authorId !== userId && !post.isAdmin) {
    return res.status(403).json({ success: false, message: "Voce não tem permissão para deletar este post." });
  }

  const removed = deletePostById(postId);
  return res.status(200).json({
    success: true,
    message: "Post removido com sucesso.",
    removed
  });
};
