import { Router } from "express";
import doctor from "./doctorRoutes";
import pharmacie from "./pharmacieRoutes";
import parapharmacie from "./parapharmacieRoutes";
import auth from "./authRouter";
const router = Router();

router.use("/doctor", doctor);
router.use("/pharmacie", pharmacie);
router.use("/parapharmacie", parapharmacie);
router.use("/auth", auth);

export default router;
