# 🎓 LearnFlow – Student Course Portal

A modern Udemy-style student learning portal built with **React (Vite)**, **Tailwind CSS**, and **Supabase**.

---

## ✨ Features

- **Course Listing** – Responsive grid of course cards with thumbnail, title, instructor and star rating
- **Course Detail** – Full-page video player with collapsible lesson sidebar
- **YouTube Embed** – Videos served via `https://www.youtube.com/embed/{id}` in a responsive iframe
- **Demo Mode** – Works out-of-the-box with sample data even before Supabase is configured
- **Dark Theme** – Premium dark UI with brand gradients and glassmorphism
- **Keyboard Navigation** – Previous/Next lesson buttons in the top bar
- **Skeleton Loaders** – Smooth loading states throughout

---

## 📁 Project Structure

```
LMS STUDENTS COURSE/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── supabase_schema.sql          ← Run this in Supabase SQL Editor
├── .env.example                 ← Copy to .env and fill in your keys
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── supabaseClient.js    ← Supabase client initialisation
    ├── components/
    │   ├── Navbar.jsx           ← Sticky top navigation
    │   ├── CourseCard.jsx       ← Course grid card
    │   ├── VideoSidebar.jsx     ← Lesson list sidebar
    │   ├── VideoPlayer.jsx      ← YouTube iframe player
    │   └── Skeletons.jsx        ← Loading placeholders
    └── pages/
        ├── Courses.jsx          ← /  – course listing
        └── CourseDetails.jsx    ← /course/:id – player + sidebar
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Open **SQL Editor** in your project dashboard
3. Paste and run the contents of `supabase_schema.sql`
4. Go to **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key

### 3. Configure environment variables

```bash
# Windows (PowerShell)
copy .env.example .env
```

Open `.env` and fill in your values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run locally

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

---

## 🗄️ Supabase Database Schema

### `courses` table

| Column           | Type    | Description                  |
|------------------|---------|------------------------------|
| `id`             | uuid    | Primary key (auto)           |
| `title`          | text    | Course title                 |
| `description`    | text    | Course description           |
| `thumbnail_url`  | text    | Cover image URL              |
| `instructor_name`| text    | Instructor full name         |
| `created_at`     | timestamptz | Creation timestamp      |

### `videos` table

| Column             | Type    | Description                        |
|--------------------|---------|------------------------------------|
| `id`               | uuid    | Primary key (auto)                 |
| `course_id`        | uuid    | Foreign key → `courses.id`         |
| `title`            | text    | Lesson title                       |
| `youtube_video_id` | text    | YouTube video ID (e.g. `dQw4w9WgXcQ`) |
| `order_number`     | int     | Sort order in sidebar              |
| `created_at`       | timestamptz | Creation timestamp            |

---

## 🎬 Adding Custom Videos

To add a video, insert into the `videos` table:

```sql
INSERT INTO videos (course_id, title, youtube_video_id, order_number)
VALUES (
  'YOUR_COURSE_UUID',
  'Lesson Title Here',
  'dQw4w9WgXcQ',   -- just the ID from https://youtube.com/watch?v=ID
  1
);
```

---

## 🛠️ Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite 5                    |
| Styling  | Tailwind CSS 3, custom utilities    |
| Icons    | Lucide React                        |
| Routing  | React Router v6                     |
| Backend  | Supabase (PostgreSQL + REST API)    |
| Fonts    | Inter (Google Fonts)                |

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```
