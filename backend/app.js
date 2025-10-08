const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const moviesRouter = require("./routes/movies");
const { errors } = require("celebrate");

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api/movies", moviesRouter);
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use(errors());
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

module.exports = app;
