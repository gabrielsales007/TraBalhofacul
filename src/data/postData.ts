import { Post } from "../model/post"; 

export const posts: Post[] = [
  {
    id: 1,
    title: "Primeiro Post",
    content: "Conteúdo inicial",
    authorId: 1,
    createdAt: new Date(),
    published: false
  },
  {
    id: 2,
    title: "Segundo Post",
    content: "Outro conteúdo",
    authorId: 2,
    createdAt: new Date(),
    published: true
  }
];
