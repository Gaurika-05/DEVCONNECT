const Comment = require("../models/comment");


const createComment = async (req, res) => {
    try {
        const newComment = new Comment({
            text: req.body.text,
            postId: req.body.postId,
            userId: req.user.id
        });

        const savedComment = await newComment.save();

        res.status(201).json(savedComment);

    } catch (err) {
        res.status(500).json(err);
    }
};


// GET COMMENTS BY POST
const getCommentsByPost = async (req, res) => {
    try {
        const comments = await Comment.find({
            postId: req.params.postId
        }).populate("author", "name");

        res.status(200).json(comments);

    } catch (err) {
        res.status(500).json(err);
    }
};


// UPDATE COMMENT
const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json("Comment not found");
        }

        // Authorization
        if (comment.userId.toString() !== req.user.id) {
            return res.status(403).json("You can update only your comment");
        }

        const updatedComment = await Comment.findByIdAndUpdate(
            req.params.id,
            { $set: { text: req.body.text } },
            { new: true }
        );

        res.status(200).json(updatedComment);

    } catch (err) {
        res.status(500).json(err);
    }
};


// DELETE COMMENT
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json("Comment not found");
        }

        // Authorization
        if (comment.userId.toString() !== req.user.id) {
            return res.status(403).json("You can delete only your comment");
        }

        await comment.deleteOne();

        res.status(200).json("Comment deleted successfully");

    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    createComment,
    getCommentsByPost,
    updateComment,
    deleteComment
};