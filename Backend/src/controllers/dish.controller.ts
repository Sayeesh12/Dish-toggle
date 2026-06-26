import { Request, Response } from "express";
import {
  getAllDishes,
  toggleDishStatus,
} from "../services/dish.service";

export const fetchDishes = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const dishes = await getAllDishes();

    res.status(200).json({
      success: true,
      data: dishes,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dishes",
    });
  }
};

export const toggleDish = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const dishId = Number(req.params.id);

    if (Number.isNaN(dishId)) {
      res.status(400).json({
        success: false,
        message: "Invalid dish id",
      });

      return;
    }

    const updatedDish = await toggleDishStatus(dishId);

    res.status(200).json({
      success: true,
      data: updatedDish,
    });
  } catch (error) {
    console.error(error);

    if (
      error instanceof Error &&
      error.message === "Dish not found"
    ) {
      res.status(404).json({
        success: false,
        message: error.message,
      });

      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to update dish",
    });
  }
};