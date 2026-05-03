const db = require('../config/db');

// GET all recipes (with search & filter)
exports.getAllRecipes = async (req, res) => {
  try {
    const { search, category, difficulty } = req.query;
    let query = `
      SELECT r.*, c.name AS category_name, c.icon AS category_icon, u.name AS author
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      LEFT JOIN users u ON r.user_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ` AND (r.title LIKE ? OR r.description LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }
    if (category) {
      query += ` AND r.category_id = ?`;
      params.push(category);
    }
    if (difficulty) {
      query += ` AND r.difficulty = ?`;
      params.push(difficulty);
    }
    query += ` ORDER BY r.created_at DESC`;

    const [recipes] = await db.execute(query, params);
    const [categories] = await db.execute('SELECT * FROM categories');

    res.render('recipes/index', {
      recipes,
      categories,
      search: search || '',
      selectedCategory: category || '',
      selectedDifficulty: difficulty || '',
      success: req.flash('success'),
      error: req.flash('error')
    });
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Failed to load recipes.' });
  }
};

// GET single recipe
exports.getRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute(`
      SELECT r.*, c.name AS category_name, c.icon AS category_icon, u.name AS author
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      LEFT JOIN users u ON r.user_id = u.id
      WHERE r.id = ?
    `, [id]);

    if (rows.length === 0) return res.render('error', { message: 'Recipe not found.' });

    const recipe = rows[0];
    recipe.ingredients_list = recipe.ingredients.split('\n').filter(i => i.trim());
    recipe.instructions_list = recipe.instructions.split('\n').filter(i => i.trim());

    const [comments] = await db.execute(`
      SELECT cm.*, u.name AS commenter_name
      FROM comments cm
      LEFT JOIN users u ON cm.user_id = u.id
      WHERE cm.recipe_id = ?
      ORDER BY cm.created_at DESC
    `, [id]);

    res.render('recipes/show', {
      recipe,
      comments,
      success: req.flash('success'),
      error: req.flash('error')
    });
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Failed to load recipe.' });
  }
};

// GET new recipe form
exports.newRecipeForm = async (req, res) => {
  const [categories] = await db.execute('SELECT * FROM categories');
  res.render('recipes/new', { categories, error: req.flash('error') });
};

// POST create recipe
exports.createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, instructions, category_id, prep_time, cook_time, servings, difficulty } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !ingredients || !instructions) {
      req.flash('error', 'Title, ingredients, and instructions are required.');
      return res.redirect('/recipes/new');
    }

    await db.execute(
      `INSERT INTO recipes (title, description, ingredients, instructions, category_id, user_id, prep_time, cook_time, servings, difficulty, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, ingredients, instructions, category_id || null, 1, prep_time || 0, cook_time || 0, servings || 1, difficulty || 'Easy', image]
    );

    req.flash('success', 'Recipe created successfully! 🎉');
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to create recipe.');
    res.redirect('/recipes/new');
  }
};

// GET edit form
exports.editRecipeForm = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM recipes WHERE id = ?', [id]);
    if (rows.length === 0) return res.render('error', { message: 'Recipe not found.' });
    const [categories] = await db.execute('SELECT * FROM categories');
    res.render('recipes/edit', { recipe: rows[0], categories, error: req.flash('error') });
  } catch (err) {
    res.render('error', { message: 'Failed to load recipe.' });
  }
};

// PUT update recipe
exports.updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, ingredients, instructions, category_id, prep_time, cook_time, servings, difficulty } = req.body;

    await db.execute(
      `UPDATE recipes SET title=?, description=?, ingredients=?, instructions=?, category_id=?, prep_time=?, cook_time=?, servings=?, difficulty=?, updated_at=NOW()
       WHERE id=?`,
      [title, description, ingredients, instructions, category_id || null, prep_time || 0, cook_time || 0, servings || 1, difficulty || 'Easy', id]
    );

    req.flash('success', 'Recipe updated successfully! ✅');
    res.redirect(`/recipes/${id}`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to update recipe.');
    res.redirect(`/recipes/${id}/edit`);
  }
};

// DELETE recipe
exports.deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM recipes WHERE id = ?', [id]);
    req.flash('success', 'Recipe deleted.');
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to delete recipe.');
    res.redirect('/recipes');
  }
};

// POST add comment
exports.addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    await db.execute(
      'INSERT INTO comments (recipe_id, user_id, content) VALUES (?, ?, ?)',
      [id, 1, content]
    );
    req.flash('success', 'Comment added!');
    res.redirect(`/recipes/${id}`);
  } catch (err) {
    console.error(err);
    res.redirect(`/recipes/${id}`);
  }
};
