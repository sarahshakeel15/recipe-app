# 🍽️ RecipeHub — Full-Stack Recipe Sharing App

**CSC-251 Web Technologies | Assignment 4 | Spring 2026**  
PMAS Arid Agriculture University Rawalpindi  
Instructor: Dr. Muhammad Habib

---

## 📋 Project Overview

RecipeHub is a full-stack recipe sharing web application built with Node.js, Express, MySQL, and Tailwind CSS. Users can browse, add, edit, delete recipes, search/filter by category and difficulty, upload images, and leave comments.

---

## 🛠️ Tech Stack

| Layer       | Technology          |
|-------------|---------------------|
| Runtime     | Node.js             |
| Framework   | Express.js          |
| Database    | MySQL (mysql2)      |
| Templating  | EJS                 |
| Styling     | Tailwind CSS (CDN)  |
| File Upload | Multer              |
| Sessions    | express-session     |
| Flash msgs  | connect-flash       |

---

## 📁 Project Structure

```
recipe-app/
├── config/
│   ├── db.js           # MySQL connection pool
│   └── setup.sql       # Database schema + seed data
├── controllers/
│   ├── homeController.js
│   └── recipeController.js
├── routes/
│   └── index.js        # All routes (web + API)
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── recipes/
│   │   ├── index.ejs
│   │   ├── show.ejs
│   │   ├── new.ejs
│   │   └── edit.ejs
│   ├── home.ejs
│   ├── about.ejs
│   └── error.ejs
├── public/
│   └── images/uploads/ # Uploaded recipe images
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Installation & Setup

### 1. Clone / Extract the Project
```bash
cd recipe-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=recipe_app
SESSION_SECRET=your_secret_key
```

### 4. Set Up MySQL Database
```bash
mysql -u root -p < config/setup.sql
```
This creates the database, all tables, and seeds sample data.

### 5. Run the App
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Open: **http://localhost:3000**

---

## 📡 API Documentation

All API endpoints return JSON.

| Method | Route              | Description              |
|--------|--------------------|--------------------------|
| GET    | `/api/recipes`     | Get all recipes          |
| GET    | `/api/recipes/:id` | Get single recipe by ID  |
| GET    | `/api/categories`  | Get all categories       |

### Example Response — GET /api/recipes
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": 1,
      "title": "Classic Pancakes",
      "difficulty": "Easy",
      "prep_time": 10,
      "cook_time": 20,
      "category_name": "Breakfast",
      "author": "Chef Admin"
    }
  ]
}
```

---

## 🌐 Deployment Steps (Render.com)

1. Push code to a GitHub repository  
   *(Remove `.env` from repo — it's in `.gitignore`)*

2. Go to [render.com](https://render.com) → **New Web Service**

3. Connect your GitHub repo

4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node

5. Add Environment Variables in Render dashboard:
   ```
   PORT=3000
   DB_HOST=your-mysql-host
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=recipe_app
   SESSION_SECRET=your-secret
   ```

6. For MySQL, use [PlanetScale](https://planetscale.com) or [Railway MySQL](https://railway.app) as a hosted database.

7. Click **Deploy** — your live URL will be provided.

---

## ✅ Features

- ✅ Home page with hero, stats, categories, featured recipes
- ✅ Recipes listing page with search + filter
- ✅ Recipe detail page with ingredients & steps
- ✅ Add new recipe (with image upload)
- ✅ Edit existing recipe
- ✅ Delete recipe with confirmation
- ✅ Comments / reviews on recipes
- ✅ About page with API docs + tech info
- ✅ REST API endpoints (JSON)
- ✅ Flash messages (success/error)
- ✅ Responsive Tailwind CSS design
- ✅ MySQL with relational tables
- ✅ Environment variable configuration
- ✅ Deployment-ready

---

## 📚 Learning Resources

- https://nodejs.org/en/docs
- https://expressjs.com
- https://www.npmjs.com/package/mysql2
- https://tailwindcss.com/docs
- https://ejs.co
- Traversy Media — Node.js Crash Course (YouTube)
- https://render.com/docs
