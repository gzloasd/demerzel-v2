import { Router, type IRouter } from "express";
import healthRouter from "./health";
import demerzelRouter from "./demerzel";

const router: IRouter = Router();

router.use(healthRouter);
router.use(demerzelRouter);

export default router;
