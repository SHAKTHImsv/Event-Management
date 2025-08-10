const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const StudentRegister = require('../models/StudentRagisterModel');

const JWT_SECRET = process.env.JWT_SECRET || 'cooliepowerhouseyenaikumkoraiyathamousey'; 

exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await StudentRegister.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }
        const token = jwt.sign(
            { id: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: '1h' } 
        );

    
        const { password: pwd, ...userWithoutPassword } = user.toObject();

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            data: userWithoutPassword
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
