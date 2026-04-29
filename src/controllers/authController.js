const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,       
            email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();

        
        const token = jwt.sign(
            {
                id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        const { password: pass, ...userData } = savedUser._doc;

       
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax"
        }).status(201).json({ success: true, data: userData });

    } catch (err) {
       
        res.status(500).json({ success: false, error: err.message });
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        
        const existingUser = await User.findOne({ email }).select("+password");

        if (!existingUser) {
            return res.status(404).json({ success: false, error: "User not found" });
        }

        const match = await bcrypt.compare(password, existingUser.password);

        if (!match) {
            return res.status(400).json({ success: false, error: "Wrong password" });
        }

        const token = jwt.sign(
            {
                id: existingUser._id,
                username: existingUser.username,
                email: existingUser.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        const { password: pass, ...userData } = existingUser._doc;

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax" 
        }).status(200).json({ success: true, data: userData });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};



const logout = async (req, res) => {
    try {
        res.clearCookie("token")
            .status(200)
            .json({ success: true, message: "User logged out successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};



const getMe = async (req, res) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json("No token");
        }

        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
            if (err) {
                return res.status(403).json("Invalid token");
            }
            
            const user = await User.findById(decoded.id).select("-password");
            res.status(200).json(user);
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    register,
    login,
    logout,
    getMe      
};