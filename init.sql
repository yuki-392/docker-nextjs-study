CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL
);

INSERT INTO tasks (title) VALUES
  ('Dockerを学習する'),
  ('Next.jsを学習する'),
  ('PostgreSQLを学習する');