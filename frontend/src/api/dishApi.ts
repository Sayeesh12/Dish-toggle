import axios from "axios";
import type { Dish } from "../types/dish.types";

const API_BASE_URL = "http://localhost:5000/api/dishes";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export const getAllDishes = async (): Promise<Dish[]> => {
  const response = await axios.get<ApiResponse<Dish[]>>(
    API_BASE_URL
  );

  return response.data.data;
};

export const toggleDish = async (
  dishId: number
): Promise<Dish> => {
  const response = await axios.patch<ApiResponse<Dish>>(
    `${API_BASE_URL}/${dishId}/toggle`
  );

  return response.data.data;
};