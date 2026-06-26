import { pool } from "../config/db";
import { getIO } from "../socket/socket";
import { Dish } from "../types/dish.types";

export const getAllDishes = async (): Promise<Dish[]> => {
  const result = await pool.query(
    `
      SELECT
        dish_id AS "dishId",
        dish_name AS "dishName",
        image_url AS "imageUrl",
        is_published AS "isPublished"
      FROM dishes
      ORDER BY dish_id;
    `
  );

  return result.rows;
};

export const toggleDishStatus = async (
  dishId: number
): Promise<Dish> => {
  const result = await pool.query(
    `
      UPDATE dishes
      SET is_published = NOT is_published
      WHERE dish_id = $1
      RETURNING
        dish_id AS "dishId",
        dish_name AS "dishName",
        image_url AS "imageUrl",
        is_published AS "isPublished";
    `,
    [dishId]
  );

  if (result.rowCount === 0) {
    throw new Error("Dish not found");
  }

  const updatedDish = result.rows[0] as Dish;

  getIO().emit("dishUpdated", updatedDish);

  return updatedDish;
};