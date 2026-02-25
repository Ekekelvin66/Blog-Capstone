import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import postRouter from './routes/posts.js'

// utility to get __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// middleware for parsing form data
app.use(express.urlencoded({ extended: true }));

// serve static assets (css, images, etc)
app.use(express.static(path.join(__dirname, 'public')));

// in-memory post storage
// let posts = [];
// let nextId = 1;

// routes
// app.get('/', (req, res) => {
//   res.render('index', { posts });
// });
app.use('/',postRouter)

// app.post('/posts', (req, res) => {
//   const { title, content } = req.body;
//   if (title && content) {
//     posts.push({ id: nextId++, title, content });
//   }
//   res.redirect('/');
// });

// app.get('/posts/:id/edit', (req, res) => {
//   const id = parseInt(req.params.id, 10);
//   const post = posts.find(p => p.id === id);
//   if (!post) {
//     return res.redirect('/');
//   }
//   res.render('edit', { post });
// });

// app.post('/posts/:id/update', (req, res) => {
//   const id = parseInt(req.params.id, 10);
//   const post = posts.find(p => p.id === id);
//   if (post) {
//     post.title = req.body.title;
//     post.content = req.body.content;
//   }
//   res.redirect('/');
// });

// app.post('/posts/:id/delete', (req, res) => {
//   const id = parseInt(req.params.id, 10);
//   posts = posts.filter(p => p.id !== id);
//   res.redirect('/');
// });

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
