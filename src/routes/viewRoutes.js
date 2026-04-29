const express = require('express');
const router = express.Router();
const Post = require('../models/post');
const User = require('../models/user');
const { protect } = require('../middlewares/auth');
const jwt = require('jsonwebtoken');


router.use(async (req, res, next) => {
  const token = req.cookies && req.cookies.token;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'noStupidQuestions');
      res.locals.user = await User.findById(decoded.id);
    } catch (err) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }
  next();
});


router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'name').sort({ createdAt: -1 });
    res.render('pages/home', { title: 'DevConnect | Home', posts });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});


router.get('/login', (req, res) => {
  if (res.locals.user) return res.redirect('/dashboard');
  res.render('pages/login', { title: 'DevConnect | Login' });
});


router.get('/register', (req, res) => {
  if (res.locals.user) return res.redirect('/dashboard');
  res.render('pages/register', { title: 'DevConnect | Register' });
});


router.get('/dashboard', protect, async (req, res) => {
  try {
   
    const posts = await Post.find({ author: req.user.id });
    const user = await User.findById(req.user.id);
    res.render('pages/dashboard', { title: 'DevConnect | Dashboard', posts, user });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});


router.get('/posts/new', protect, (req, res) => {
  res.render('pages/create-post', { title: 'DevConnect | Create Post' });
});


router.get('/posts/:id/edit', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post || post.author.toString() !== req.user.id) {
      return res.redirect('/dashboard');
    }
    res.render('pages/edit-post', { title: 'DevConnect | Edit Post', post });
  } catch (err) {
    res.redirect('/dashboard');
  }
});


router.get('/posts/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'name' }
      });
    if (!post) return res.status(404).send('Post Not Found');
    res.render('pages/post-detail', { title: `DevConnect | ${post.title}`, post });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
