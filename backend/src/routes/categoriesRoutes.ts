import { Router } from "express";
import { categoriesRepo } from "../repositories";

const router = Router();
router.get("/categories", (_req, res) => {
  res.status(200).json({ categories: categoriesRepo.findAll() });
});

export default router;
