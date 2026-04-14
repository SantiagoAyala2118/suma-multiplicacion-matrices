import { Router } from "express";
import calculationRouter from "./matrizCalculation.routes.js";

const router = Router();

router.use(calculationRouter);

export default router;
