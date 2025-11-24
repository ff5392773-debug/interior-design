const express = require('express');
const Blog = require('..C:\Users\Desktop\interior design\backend\routers');
const auth = require('..C:\Users\Desktop\interior design\backend\routers');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const blog = new Blog(req.body);
  await blog.save();
  res.send(blog);
});

router.get('/', async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.send(blogs);
});

router.delete('/:id', auth, async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.send('Deleted');
});

module.exports = router;
