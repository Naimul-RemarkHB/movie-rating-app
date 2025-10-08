const db = require("../db");

exports.listMovies = async () => {
  const q = `
    SELECT m.id, m.title, m.description, m.dp,
      COALESCE(ROUND(AVG(r.rating)::numeric,2), 0) AS avg_rating,
      COUNT(r.*) AS ratings_count
    FROM movies m
    LEFT JOIN ratings r ON r.movie_id = m.id
    GROUP BY m.id
    ORDER BY avg_rating DESC, ratings_count DESC
    LIMIT 100
  `;
  const { rows } = await db.query(q);
  return rows;
};

exports.getMovie = async (id) => {
  const movieQ = "SELECT id, title, description, dp FROM movies WHERE id = $1";
  const ratingsQ =
    "SELECT id, rating, comment, created_at FROM ratings WHERE movie_id = $1 ORDER BY created_at DESC LIMIT 200";
  const castsQ = `
    SELECT 
      c.id AS cast_id,
      c.fullname AS cast_name,
      c.gender,
      c.age,
      c.dp,
      cm.role
    FROM casts_movies cm
    JOIN movies m ON cm.movie_id = m.id
    JOIN casts c ON cm.cast_id = c.id
    WHERE m.id = $1;
  `;
  const statsQ = `SELECT id, title, value, category FROM public.stats WHERE movie_id = $1`;
  const mediaQ = `SELECT id, format, path, prefix FROM public.media WHERE movie_id = $1`;

  const movieRes = await db.query(movieQ, [id]);
  if (movieRes.rows.length === 0) return null;
  const ratingsRes = await db.query(ratingsQ, [id]);
  const castsRes = await db.query(castsQ, [id]);
  const statsRes = await db.query(statsQ, [id]);
  const mediaRes = await db.query(mediaQ, [id]);
  const avgRes = await db.query(
    "SELECT COALESCE(ROUND(AVG(rating)::numeric,2),0) AS avg FROM ratings WHERE movie_id = $1",
    [id]
  );
  return {
    ...movieRes.rows[0],
    avg_rating: avgRes.rows[0].avg,
    ratings: ratingsRes.rows,
    castings: castsRes.rows,
    statsRes: statsRes.rows,
    mediaRes: mediaRes.rows,
  };
};

exports.createMovie = async ({ title, description }) => {
  const q =
    "INSERT INTO movies (title, description) VALUES ($1, $2) RETURNING id, title, description";
  const { rows } = await db.query(q, [title, description]);
  return rows[0];
};

exports.addRating = async ({ movieId, rating, comment }) => {
  const q =
    "INSERT INTO ratings (movie_id, rating, comment) VALUES ($1, $2, $3) RETURNING id, rating, comment, created_at";
  const { rows } = await db.query(q, [movieId, rating, comment]);
  return rows[0];
};
