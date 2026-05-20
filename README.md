# Cursor-Supabase-MCP
Built a Spotify-inspired music discovery app using React, TypeScript, Supabase, and Cursor AI MCP integration. Learned database setup, likes persistence, RLS concepts, environment variables, and AI-assisted development workflows with Cursor + Supabase MCP. (only update like counts the main goal to understand concepts)

# NextSound 🎵

A modern music discovery app built with React, TypeScript, and Spotify API integration.  
This project helped me learn how to integrate **Cursor AI + Supabase MCP** into a real-world application workflow.

---

## 🚀 What I Built

NextSound is a Spotify-inspired music discovery platform where users can:

- Browse tracks, albums, and artists
- Search music using Spotify API
- View real album artwork and metadata
- Like/unlike tracks
- Store likes using Supabase database
- Connect frontend apps with Supabase using MCP

---

# 🧠 What I Learned

This project was mainly focused on learning:

- Connecting **Cursor AI** with **Supabase MCP**
- Using MCP tools inside Cursor effectively
- Setting up and connecting a Supabase database
- Managing `.env` files securely
- Understanding how frontend apps connect with databases
- Database table creation using MCP
- Handling likes state and persistence
- Basic backend + frontend integration
- Git branches and project workflows
- Understanding RLS (Row Level Security)
- npm workflow and project setup
- React + TypeScript project structure
- Debugging real-world state management issues

---

# 🛠️ Core Technologies

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- Spotify Web API
- Supabase
- Cursor AI
- MCP (Model Context Protocol)
- Node.js + Express

---

# 🔥 Main Feature I Implemented

## ❤️ Likes Feature with Supabase

I implemented a real like/unlike system for every Track Card.

### Features

- Every track starts with `0 likes`
- Clicking ❤️ increases likes
- Clicking again removes the like
- Likes are stored in Supabase
- Persistent database-backed state

### Challenge I Faced

Initially, the like state behaved incorrectly:

```txt
0 → 1 → 0 instantly
```

The issue was caused by improper toggle/state synchronization.

### How I Fixed It

I redesigned the logic so that:

- First click → adds like (`0 → 1`)
- Second click → removes like (`1 → 0`)
- State remains stable
- Added proper insert/delete handling
- Prevented duplicate like behavior

This helped me understand:

- state synchronization
- optimistic UI updates
- database consistency
- frontend/backend interaction

---

# 🧩 Supabase MCP Learning

One of the biggest things I learned was how to use **Supabase MCP** inside Cursor AI.

## Prompt Example 1

```txt
Use the Supabase MCP to create a new project and set up a connection between NextSound and my database.
Explain how to create a .env file.
Include:
- VITE_SUPABASE_ANON_KEY
- VITE_SUPABASE_URL
Fetch their values using the Supabase MCP.
Keep your answer very concise.
```

### What I Learned

- Creating Supabase projects
- Fetching project credentials
- Connecting frontend apps securely
- Managing environment variables

---

## Prompt Example 2

```txt
Implement a likes feature that adds a heart button on every Track Card.
Set up a Supabase table that stores the number of likes that each track has.
Every track starts with 0 likes.

The .env file already exists at nextsound/.env with:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

Use the Supabase MCP to read the .env values and set up the table.
```

### What I Learned

- MCP-based database setup
- Table creation
- Database CRUD operations
- Like toggle logic
- Real-world debugging

---

# 🔐 Security Concepts Learned

Although I did not complete Authentication due to Cursor free-version limitations, I still learned:

- What Row Level Security (RLS) is
- Why databases need security policies
- How Supabase protects data access
- Basic authentication workflow concepts

---

# ⚡ Challenges I Faced

## 1. Like Toggle Bugs

- Incorrect UI updates
- Duplicate state changes
- Sync issues between frontend and database

## 2. Environment Variable Setup

- Incorrect `.env` formatting
- Missing API keys
- Understanding secure credential storage

## 3. MCP Understanding

Initially confusing:

- how MCP communicates
- how Cursor reads context
- how database actions are generated

After practice, I learned how to write better prompts and guide Cursor effectively.

---

# 📚 Concepts I Now Understand

## Frontend

- React components
- Props/state
- TypeScript basics
- API integration
- UI state handling

## Backend & Database

- Supabase tables
- CRUD operations
- RLS basics
- Environment variables
- Database persistence

## AI Development Workflow

- Prompt engineering
- Cursor AI workflows
- MCP integrations
- AI-assisted debugging
- AI pair programming

---

# ▶️ Getting Started

```bash
git clone <your-repo-url>

cd nextsound

npm install

npm run dev
```

---

# 🌱 Future Improvements

- Authentication
- User-specific playlists
- Saved favorites
- Real-time updates
- Music recommendations
- Full production deployment

---

# 🙌 Credits

Inspired by:

- Cursor x Supabase MCP Project
- Spotify UI concepts
- NextWork learning platform

YouTube Project:  
[Cursor x Supabase MCP Tutorial](https://youtu.be/Ukfu_k6zwRc?si=yPg1iPzMGkPvSs37&utm_source=chatgpt.com)

---

# 💡 Final Thoughts

This project helped me understand how modern AI-assisted development works using Cursor AI + MCP + Supabase.

More than just building features, I learned:

- how to debug real problems,
- how databases connect with frontend apps,
- and how to work alongside AI tools effectively.

This was one of my first projects where I truly felt how powerful AI-assisted software engineering can be.
