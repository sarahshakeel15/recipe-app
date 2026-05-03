const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const homeController = require('../controllers/homeController');
const multer = require('multer');
const path = require('path');

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/images/uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    cb(null, allowed.test(file.mimetype));
  }
});

// Home & About
router.get('/', homeController.getHomePage);
router.get('/about', homeController.getAboutPage);

// Recipe CRUD
router.get('/recipes', recipeController.getAllRecipes);
router.get('/recipes/new', recipeController.newRecipeForm);
router.post('/recipes', upload.single('image'), recipeController.createRecipe);
router.get('/recipes/:id', recipeController.getRecipe);
router.get('/recipes/:id/edit', recipeController.editRecipeForm);
router.put('/recipes/:id', recipeController.updateRecipe);
router.delete('/recipes/:id', recipeController.deleteRecipe);

// Comments
router.post('/recipes/:id/comments', recipeController.addComment);

// API Routes (JSON)
router.get('/api/recipes', async (req, res) => {
  const db = require('../config/db');
  try {
    const [recipes] = await db.execute(`
      SELECT r.*, c.name AS category_name, u.name AS author
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      LEFT JOIN users u ON r.user_id = u.id
      ORDER BY r.created_at DESC
    `);
    res.json({ success: true, count: recipes.length, data: recipes });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/api/recipes/:id', async (req, res) => {
  const db = require('../config/db');
  try {
    const [rows] = await db.execute('SELECT * FROM recipes WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/api/categories', async (req, res) => {
  const db = require('../config/db');
  try {
    const [categories] = await db.execute('SELECT * FROM categories');
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
