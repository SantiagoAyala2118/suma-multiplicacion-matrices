import Router from "express";
import { calcularMatriz } from "../controllers/calculation.controller.js";

const calculationRouter = Router();

calculationRouter.post("/calculate", calcularMatriz);

export default calculationRouter;
