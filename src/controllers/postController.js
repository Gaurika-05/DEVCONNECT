const Post = require("../models/post");
const Comment = require("../models/comment");

const createPost = async (req, res) => {
    try {
        const newPost = new Post({
            title: req.body.title,
            content: req.body.content,
            author: req.user.id
        });
        const savedPost = await newPost.save();
        res.status(201).json({ success: true, data: savedPost });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "name")
            .sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json(err);
    }
};

const getPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "name")
            .populate({
                path: "comments",
                populate: { path: "author", select: "name" }
            });
        if (!post) return res.status(404).json("Post not found");
        res.status(200).json(post);
    } catch (err) {
        res.status(500).json(err);
    }
};

const updatePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json("Post not found");
        if (post.author.toString() !== req.user.id)
            return res.status(403).json("You can only update your own post");
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            { $set: { title: req.body.title, content: req.body.content } },
            { new: true }
        );
        res.status(200).json({ success: true, data: updatedPost });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json("Post not found");
        if (post.author.toString() !== req.user.id)
            return res.status(403).json("You can only delete your own post");
        await Comment.deleteMany({ post: req.params.id });
        await post.deleteOne();
        res.status(200).json({ success: true, message: "Post deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const toggleLike = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json("Post not found");
        const alreadyLiked = post.likes.includes(req.user.id);
        if (alreadyLiked) {
            post.likes = post.likes.filter(id => id.toString() !== req.user.id);
        } else {
            post.likes.push(req.user.id);
        }
        await post.save();
        res.status(200).json({ success: true, data: post.likes, liked: !alreadyLiked, likeCount: post.likes.length });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const addComment = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json("Post not found");
        const newComment = new Comment({
            content: req.body.content,
            post: req.params.id,
            author: req.user.id
        });
        const savedComment = await newComment.save();
        res.status(201).json({ success: true, data: savedComment });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

module.exports = { createPost, getPosts, getPost, updatePost, deletePost, toggleLike, addComment };