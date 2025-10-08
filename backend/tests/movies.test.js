const request = require("supertest");
const app = require("../app");
const db = require("../db");

beforeEach(async () => {
  await db.query("BEGIN");
});

afterEach(async () => {
  await db.query("ROLLBACK");
});

afterAll(async () => {
  await db.pool.end();
});

test("create movie and add rating", async () => {
  const movieRes = await request(app)
    .post("/api/movies")
    .send({ title: "Test Movie", description: "desc" });
  expect(movieRes.statusCode).toBe(201);
  const movie = movieRes.body;

  const rateRes = await request(app)
    .post(`/api/movies/${movie.id}/ratings`)
    .send({ rating: 4, comment: "Nice" });
  expect(rateRes.statusCode).toBe(201);
  expect(rateRes.body.rating).toBe(4);

  const getRes = await request(app).get(`/api/movies/${movie.id}`);
  expect(getRes.statusCode).toBe(200);
  expect(getRes.body.avg_rating).toBeDefined();
});
