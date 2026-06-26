DROP TABLE IF EXISTS dishes;

CREATE TABLE dishes (
    dish_id INTEGER PRIMARY KEY,
    dish_name VARCHAR(255) NOT NULL,
    image_url TEXT NOT NULL,
    is_published BOOLEAN NOT NULL
);