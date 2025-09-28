

import { posts } from "../data/postData";
import { Post } from "../model/post";

interface PostInput {
  title: string;
  content: string;
  authorId: number;
}

export function createPost(input: PostInput): Post {
  const { title, content, authorId } = input;

  if (!title || title.trim().length < 3) {
    throw new Error("O titulo deve conter no minimo 3 caracteres.");
  }
  if (!content || content.trim().length < 10) {
    throw new Error("O conteudo deve conter no minimo 10 caracteres.");
  }

  const newPost: Post = {
    id: posts.length + 1,
    title: title.trim(),
    content: content.trim(),
    authorId,
    createdAt: new Date(),
    published: false
  };

  posts.push(newPost);
  return newPost;
}

interface PatchPostInput {
  id: number;
  title?: string;
  content?: string;
  published?: boolean;
}

export function patchPost(input: PatchPostInput): Post {
  const { id, title, content, published } = input;

  const index = posts.findIndex(p => p.id === id);
  if (index === -1) throw new Error("Post nao encontrado.");

  if (title !== undefined) {
    if (title.trim().length < 3) throw new Error("O titulo deve ter no minimo 3 caracteres.");
    posts[index].title = title.trim();
  }

  if (content !== undefined) {
    if (content.trim().length < 10) throw new Error("O conteudo deve ter no minimo 10 caracteres.");
    posts[index].content = content.trim();
  }

  if (published !== undefined) {
    if (typeof published !== "boolean") throw new Error("O campo published deve ser true ou false.");
    posts[index].published = published;
  }

  return posts[index];
}

export function findPostById(id: number): Post | undefined {
  return posts.find(p => p.id === id);
}

export function deletePostById(id: number): boolean {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return false;

  posts.splice(index, 1);
  return true;
}
