const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

//Function that handles User Registration
const handleUserRegister = async (req, res) => {
    try {
        const { username, email, password} = req.body;

        //Check user already exists
        const existUser = await User.findOne({ email });
        if(existUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        //Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        //New User Creation
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();
        return res.status(201).json({
            success: true,
            message: "User Register Successfully."
        });
    }catch(error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Errror",
            error: error
        })
    }
}

//Function that handles User login system
const handleUserLogin = async (req, res) => {
    try {
        const {email, password} = req.body;

        //Check user is exist or not
        const user = await User.findOne({ email });
        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        //Compate password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(401).json({
                sucess: false,
                message: 'Invalide Credentials'
            });
        }

        //Generate JWT
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );

        return res.status(200).json({
            success: true,
            token
        });
    }catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        })
    }
}



module.exports = {
    handleUserRegister,
    handleUserLogin
};