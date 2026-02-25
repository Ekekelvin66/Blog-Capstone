import express from 'express'
const router =express.Router();

let posts = [];
let nextId = 1;

router.get('/', (req, res) => {
  res.render('index', { posts });
});

router.post('/posts', (req, res) => {
   console.log(req.body)
  const { title, content } = req.body;
  if (title && content) {
    posts.push({ id: nextId++, title, content });
   
  }
  res.redirect('/');
});

router.get('/posts/:id/edit', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const post = posts.find(p => p.id === id);
  if (!post) {
    return res.redirect('/');
  }
  res.render('edit', { post });
});

router.post('/posts/:id/update', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const post = posts.find(p => p.id === id);
  if (post) {
    post.title = req.body.title;
    post.content = req.body.content;
  }
  res.redirect('/');
});

router.post('/posts/:id/delete', (req, res) => {
  const id = parseInt(req.params.id, 10);
  posts = posts.filter(p => p.id !== id);
  res.redirect('/');
});
router.get('/posts/:id/view',(req,res)=>{
    const id=parseInt(req.params.id,10);
    const post =posts.find((p)=>p.id===id)
    if(!post){
        return res.redirect('/')
    }
    return res.render('show',{post})

});
export default router