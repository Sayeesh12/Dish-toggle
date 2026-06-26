import type { Dish } from "../types/dish.types";

interface DishCardProps {
  dish: Dish;
  onToggle: (dishId: number) => void;
}

const DishCard = ({
  dish,
  onToggle,
}: DishCardProps) => {
  return (
    <div className="dish-card">
      <img
        src={dish.imageUrl}
        alt={dish.dishName}
        className="dish-image"
      />

      <h3>{dish.dishName}</h3>

      <p>
        Status:
        <span
          className={
            dish.isPublished
              ? "published"
              : "unpublished"
          }
        >
          {dish.isPublished
            ? " Published"
            : " Unpublished"}
        </span>
      </p>

     <button onClick={() => onToggle(dish.dishId)}>
  {dish.isPublished ? "Unpublish" : "Publish"}
</button>
    </div>
  );
};

export default DishCard;