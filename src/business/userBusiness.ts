import { users } from "../data/userData";
import { User } from "../model/user";

export function findUserById(id: number): User | undefined {
  return users.find(u => u.id === id);
}

export function findUsersByAgeRange(min: number, max: number): User[] {
  return users.filter(u => {
    const age = u.age ?? 0;
    return age >= min && age <= max;
  });
}

interface UpdateUserInput {
  id: number;
  name: string;
  email: string;
  role: string;
  age: number;
}

export function updateUser(input: UpdateUserInput): User {
  const { id, name, email, role, age } = input;

  if (!name || name.trim().length < 3) {
    throw new Error("O nome deve ter pelo menos 3 letras.");
  }
  if (!email || !email.includes("@")) {
    throw new Error("Email invalido.");
  }
  if (!role || role.trim().length < 3) {
    throw new Error("O campo role deve ter pelo menos 3 caracteres.");
  }
  if (!age || age < 0) {
    throw new Error("Idade invaalida.");
  }

  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    throw new Error("Usuario nao encontrado.");
  }

  const emailConflict = users.some(u => u.email === email && u.id !== id);
  if (emailConflict) {
    throw new Error("email ja estaa sendo usado por outro usuario.");
  }

  const updatedUser: User = { id, name: name.trim(), email: email.trim(), role: role.trim(), age };
  users[index] = updatedUser;

  return updatedUser;
}