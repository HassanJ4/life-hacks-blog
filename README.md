# Database-Driven Blog with Comments
Life Hacks is a full‑stack blog application built with Next.js, PostgreSQL, and Tailwind CSS. It allows users to browse helpful tips, filter posts by category, create new posts, and leave comments.

## Features
- Filter posts by category (Productivity, Health, Education, Finance)
- Create new posts with a title, content, and category
- View individual posts with full details
- Add comments to posts
- Delete posts using server actions

## Components
- `Header.jsx` Global navigation bar used across all pages

- `AddComment.jsx` Form for submitting comments on a post

- `Comments.jsx` Displays all comments for a post

- `DeleteButton.jsx` – Handles deleting posts 

## How it works
- The app uses a Next.js App Router, which maps folders directly to routes. 
- A PostgreSQL database stores posts and comments, and server actions handle creating and deleting data securely on the server.

## What I learned
- How to structure a project using the Next.js App Router

## Things I found difficult
- Understanding the differences between Server Components and Client Componenets in Next.js
- Fetching data from the PostgreSQL database inside server components.
- Managing foreign key relationships between posts and comments.
- Filtering posts by category using query parameters.
- Debugging Next.js errors like `searchParams` being a Promise and needing `await`.
- Applying Tailwind CSS styling to make the interface look clean and readable.

## How to run it 
- Clone the repository
- Install the dependencies with `npm install`
- Run server with `npm run dev`
- Open in browser at `http://localhost:3000`