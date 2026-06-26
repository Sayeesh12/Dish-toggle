import { Router } from "express";
import {
  fetchDishes,
  toggleDish,
} from "../controllers/dish.controller";

const router = Router();

router.get("/", fetchDishes);

router.patch("/:id/toggle", toggleDish);

export default router;