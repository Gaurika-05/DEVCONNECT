const User = require("../models/user");
const Post = require("../models/post");
const Comment = require("../models/comment");
const bcrypt = require("bcryptjs");


const updateUser = async (req, res) => {
    try {
        if (req.user.id !== req.params.id) {
            return res.status(403).json("You can update only your account");
        }

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );

        res.status(200).json(updatedUser);

    } catch (err) {
        res.status(500).json(err);
    }
};



const deleteUser = async (req, res) => {
    try {
        if (req.user.id !== req.params.id) {
            return res.status(403).json("You can delete only your account");
        }

        await User.findByIdAndDelete(req.params.id);
        await Post.deleteMany({ userId: req.params.id });
        await Comment.deleteMany({ userId: req.params.id });

        res.status(200).json("User deleted successfully");

    } catch (err) {
        res.status(500).json(err);
    }
};


const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json("User not found");
        }

        const { password, ...info } = user._doc;

        res.status(200).json(info);

    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    updateUser,
    deleteUser,
    getUser
};