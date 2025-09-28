import { Request, Response } from "express";
import { findUserById, updateUser, findUsersByAgeRange } from "../business/userBusiness";

export const getUserById = (req: Request, res: Response) => {
  const idParam = req.params.id;
  const userId = parseInt(idParam, 10);

  if (Number.isNaN(userId)) {
    return res.status(400).json({
      success: false,
      message: "ID invalido. Deve ser um número inteiro."
    });
  }

  const user = findUserById(userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "Usuaario nao encontrado."
    });
  }

  return res.status(200).json({ success: true, data: user });
};

export const getUserByAgeRange = (req: Request, res: Response) => {
  const min = parseInt(req.query.min as string, 10);
  const max = parseInt(req.query.max as string, 10);

  if (Number.isNaN(min) || Number.isNaN(max)) {
    return res.status(400).json({
      success: false,
      message: "Paraametros 'min' e 'max' devem ser numeros."
    });
  }

  const users = findUsersByAgeRange(min, max);
  return res.status(200).json({ success: true, data: users });
};

export const putUserController = (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, email, role, age } = req.body;

    if (name === undefined || email === undefined || role === undefined || age === undefined) {
      return res.status(400).json({
        success: false,
        message: "Todos os campos (name, email, role, age) devem ser fornecidos."
      });
    }

    const updated = updateUser({ id, name, email, role, age });
    res.status(200).json({
      success: true,
      message: "Usuario atualizado com sucesso!!!!",
      data: updated
    });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
