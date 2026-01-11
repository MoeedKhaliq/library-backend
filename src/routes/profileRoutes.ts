import express, { Router } from "express";
import controllers from "../controllers/index.js";

const router: Router = express.Router();

router.get("/profile", controllers.profileController.getProfileController);
router.put("/profile", controllers.profileController.updateProfileController);

export { router as profileRouter };
