import { Router } from "express";
import { getRegions, getRegionById } from "../controllers/regionController";

const router = Router();

router.get("/", getRegions);
router.get("/:id", getRegionById);

export default router;
