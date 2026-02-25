# Blog Capstone

Simple blog web application built with Node.js, Express.js, and EJS. Posts are stored in memory and will reset when the server restarts.

## Features

- Create new posts (title + content)
- View all posts on the home page
- Edit existing posts
- Delete posts
- Responsive styling with CSS

## Project Structure

```
blog-Capstone/
  public/
    style.css       # application styles
  views/
    index.ejs       # home page with list and creation form
    edit.ejs        # edit post form
  server.js         # Express server and routing logic
  package.json      # dependencies and scripts
  README.md         # this file
```

## Getting Started

1. Install dependencies
   ```bash
   npm install
   ```
2. Start the server
   ```bash
   npm start
   ```
3. Open a browser and navigate to `http://localhost:3000`


Notes: No database is used; refresh the server to clear posts.