const express = require("express");
const router = express.Router();

const {
    createComment,
    getCommentsByPost,
    updateComment,
    deleteComment
} = require("../controllers/commentController");

const { protect } = require("../middlewares/auth");


router.use((req, res, next) => {
    console.log(`[CommentRouter] ${req.method} ${req.originalUrl}`);
    next();
});


router.post("/", protect, createComment);


router.get("/post/:postId", getCommentsByPost);


router.put("/:id", protect, updateComment);


router.delete("/:id", protect, deleteComment);

module.exports = router;

