import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import parcelsRouter from "./parcels";
import tripsRouter from "./trips";
import clientsRouter from "./clients";
import invoicesRouter from "./invoices";
import employeesRouter from "./employees";
import complaintsRouter from "./complaints";
import cargoRouter from "./cargo";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(parcelsRouter);
router.use(tripsRouter);
router.use(clientsRouter);
router.use(invoicesRouter);
router.use(employeesRouter);
router.use(complaintsRouter);
router.use(cargoRouter);

export default router;
