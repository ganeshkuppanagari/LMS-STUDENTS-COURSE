-- ============================================================
-- LearnFlow LMS – Supabase Database Schema
-- Run this in your Supabase SQL Editor (Project → SQL Editor → New Query)
-- ============================================================

-- Enable UUID extension (already enabled in Supabase by default)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ── Table: courses ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title           TEXT NOT NULL,
  description     TEXT,
  thumbnail_url   TEXT,
  instructor_name TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── Table: videos ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS videos (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id         UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title             TEXT NOT NULL,
  youtube_video_id  TEXT NOT NULL,
  order_number      INTEGER NOT NULL DEFAULT 1,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster video lookups by course
CREATE INDEX IF NOT EXISTS idx_videos_course_id ON videos(course_id);
CREATE INDEX IF NOT EXISTS idx_videos_order     ON videos(course_id, order_number);


-- ── Row Level Security (RLS) ─────────────────────────────────────────────────
-- Enable RLS (recommended for production)
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos  ENABLE ROW LEVEL SECURITY;

-- Allow anyone with the anon key to READ courses and videos
-- (change to authenticated-only in production)
CREATE POLICY "Public read courses"
  ON courses FOR SELECT
  USING (true);

CREATE POLICY "Public read videos"
  ON videos FOR SELECT
  USING (true);


-- ── Sample Data ──────────────────────────────────────────────────────────────
-- Insert two sample courses

INSERT INTO courses (title, description, thumbnail_url, instructor_name) VALUES
(
  'Complete Web Development Bootcamp 2024',
  'Learn HTML, CSS, JavaScript, React, Node.js and more. Build 16+ real-world projects from scratch with hands-on practice.',
  'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=640&q=80',
  'Angela Yu'
),
(
  'React – The Complete Guide (Hooks, Router, Redux)',
  'Dive in and learn React JS from scratch! Learn Hooks, Redux, React Router, Next.js and much more with lots of practice.',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&q=80',
  'Maximilian Schwarzmüller'
);


-- Insert videos for Course 1 (Web Dev Bootcamp)
-- ⚠️  Replace youtube_video_id values with your actual YouTube IDs
WITH c AS (SELECT id FROM courses WHERE title = 'Complete Web Development Bootcamp 2024' LIMIT 1)
INSERT INTO videos (course_id, title, youtube_video_id, order_number)
SELECT
  c.id,
  v.title,
  v.yt_id,
  v.ord
FROM c, (VALUES
  ('Welcome & Course Roadmap',       'PkZNo7MFNFg', 1),
  ('How Websites Work',              'zXqs6X0lzKI', 2),
  ('HTML Structure & Semantics',     'UB1O30fR-EE', 3),
  ('CSS Fundamentals Deep Dive',     'yfoY53QXEnI', 4),
  ('Flexbox & CSS Grid Mastery',     'JJSoEo8JSnc', 5),
  ('JavaScript Fundamentals',        'W6NZfCO5SIk', 6),
  ('DOM Manipulation',               'y17RuWkWdn8', 7),
  ('Intro to React & JSX',           'Tn6-PIqc4UM', 8)
) AS v(title, yt_id, ord);


-- Insert videos for Course 2 (React Guide)
WITH c AS (SELECT id FROM courses WHERE title = 'React – The Complete Guide (Hooks, Router, Redux)' LIMIT 1)
INSERT INTO videos (course_id, title, youtube_video_id, order_number)
SELECT
  c.id,
  v.title,
  v.yt_id,
  v.ord
FROM c, (VALUES
  ('What is React & Why Use It?',    'Tn6-PIqc4UM', 1),
  ('Components & Props',             'Y6aYx_KKM7A', 2),
  ('State & useState Hook',          'O6P86uwfdR0', 3),
  ('useEffect – Side Effects',       'dH6i3GurZW8', 4),
  ('React Router v6',                'Ul3y1LXxzdU', 5),
  ('Context API & useContext',       '5LrDIWkK_Bc', 6),
  ('Redux Toolkit Intro',            'iBUJVy8phqw', 7)
) AS v(title, yt_id, ord);
