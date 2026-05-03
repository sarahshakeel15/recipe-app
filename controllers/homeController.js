const db = require('../config/db');

exports.getHomePage = async (req, res) => {
  try {
    const [featured] = await db.execute(`
      SELECT r.*, c.name AS category_name, c.icon AS category_icon, u.name AS author
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.id
      LEFT JOIN users u ON r.user_id = u.id
      ORDER BY r.created_at DESC LIMIT 6
    `);

    const [categories] = await db.execute(`
      SELECT c.*, COUNT(r.id) AS recipe_count
      FROM categories c
      LEFT JOIN recipes r ON r.category_id = c.id
      GROUP BY c.id
    `);

    const [stats] = await db.execute(`
      SELECT
        (SELECT COUNT(*) FROM recipes) AS total_recipes,
        (SELECT COUNT(*) FROM categories) AS total_categories,
        (SELECT COUNT(*) FROM users) AS total_users,
        (SELECT COUNT(*) FROM comments) AS total_comments
    `);

    res.render('home', {
      featured,
      categories,
      stats: stats[0],
      success: req.flash('success')
    });
  } catch (err) {
    console.error(err);
    res.render('home', { featured: [], categories: [], stats: {}, success: [] });
  }
};

exports.getAboutPage = (req, res) => {
  res.render('about');
};
