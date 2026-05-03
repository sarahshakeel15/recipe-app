-- Run this script to set up your MySQL database
-- mysql -u root -p < config/setup.sql

CREATE DATABASE IF NOT EXISTS recipe_app;
USE recipe_app;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(50) DEFAULT '🍽️'
);

-- Recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  ingredients TEXT NOT NULL,
  instructions TEXT NOT NULL,
  category_id INT,
  user_id INT,
  prep_time INT DEFAULT 0,
  cook_time INT DEFAULT 0,
  servings INT DEFAULT 1,
  difficulty ENUM('Easy', 'Medium', 'Hard') DEFAULT 'Easy',
  image VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Comments table
CREATE TABLE IF NOT EXISTS comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  recipe_id INT NOT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed categories
INSERT IGNORE INTO categories (name, icon) VALUES
('Breakfast', '🍳'),
('Lunch', '🥗'),
('Dinner', '🍲'),
('Dessert', '🍰'),
('Snacks', '🍟'),
('Beverages', '🥤'),
('Vegetarian', '🥦'),
('BBQ & Grills', '🔥');

-- Seed sample user (password: password123)
INSERT IGNORE INTO users (name, email, password) VALUES
('Chef Admin', 'admin@recipes.com', '$2b$10$examplehashedpassword');

-- Seed sample recipes
INSERT INTO recipes (title, description, ingredients, instructions, category_id, user_id, prep_time, cook_time, servings, difficulty) VALUES
('Classic Pancakes', 'Fluffy and golden pancakes perfect for breakfast.', '1.5 cups all-purpose flour\n1 tsp baking powder\n0.5 tsp baking soda\n1 tbsp sugar\n1 cup buttermilk\n1 egg\n2 tbsp melted butter', '1. Mix dry ingredients in a bowl.\n2. Whisk wet ingredients separately.\n3. Combine and mix until just blended.\n4. Cook on a greased skillet over medium heat.\n5. Flip when bubbles form on surface.\n6. Serve hot with maple syrup.', 1, 1, 10, 20, 4, 'Easy'),
('Grilled Chicken Salad', 'A healthy and delicious lunch option.', '2 chicken breasts\n1 head romaine lettuce\n1 cup cherry tomatoes\n0.5 cucumber\n2 tbsp olive oil\n1 lemon\nSalt and pepper', '1. Marinate chicken in olive oil, lemon, salt, pepper.\n2. Grill chicken for 6-7 minutes each side.\n3. Let rest and slice.\n4. Toss salad vegetables.\n5. Top with chicken and dressing.', 2, 1, 15, 15, 2, 'Easy'),
('Beef Lasagna', 'Classic Italian comfort food layered to perfection.', '500g ground beef\n12 lasagna sheets\n2 cups marinara sauce\n2 cups bechamel sauce\n2 cups mozzarella cheese\n1 onion\n3 garlic cloves', '1. Brown beef with onion and garlic.\n2. Add marinara sauce and simmer 20 mins.\n3. Cook lasagna sheets.\n4. Layer: sauce, pasta, beef, bechamel, cheese.\n5. Repeat layers and top with cheese.\n6. Bake at 375°F for 45 minutes.', 3, 1, 30, 60, 6, 'Medium'),
('Chocolate Lava Cake', 'Indulgent molten chocolate cake for dessert lovers.', '200g dark chocolate\n100g butter\n4 eggs\n4 egg yolks\n100g sugar\n50g flour\nPinch of salt', '1. Melt chocolate and butter together.\n2. Beat eggs, yolks, and sugar until thick.\n3. Fold in chocolate mixture.\n4. Add flour and salt.\n5. Pour into greased ramekins.\n6. Bake at 425°F for 12 minutes.\n7. Serve immediately.', 4, 1, 20, 12, 4, 'Medium');
