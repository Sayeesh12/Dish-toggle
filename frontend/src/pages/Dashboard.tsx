import { useEffect, useState } from "react";
import { io } from "socket.io-client";

import DishCard from "../components/DishCard";
import {
  getAllDishes,
  toggleDish,
} from "../api/dishApi";

import type { Dish } from "../types/dish.types";

const socket = io(import.meta.env.VITE_SOCKET_URL);

const Dashboard = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDishes = async () => {
    try {
      const data = await getAllDishes();
      setDishes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (
    dishId: number
  ) => {
    try {
      await toggleDish(dishId);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchDishes();

    socket.on(
      "dishUpdated",
      (updatedDish: Dish) => {
        setDishes((prevDishes) =>
          prevDishes.map((dish) =>
            dish.dishId ===
            updatedDish.dishId
              ? updatedDish
              : dish
          )
        );
      }
    );

    return () => {
      socket.off("dishUpdated");
    };
  }, []);

  if (loading) {
    return <h2>Loading dishes...</h2>;
  }

  return (
    <div className="dashboard">
      <h1>Dish Dashboard</h1>

      <div className="dish-grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish.dishId}
            dish={dish}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;