const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();
const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        //Get the Token from Headers
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                sucess: false,
                message: 'Unauthorized: No Token Provided'
            });
        }

        //Extract Token
        const token = authHeader.split(' ')[1];

        //Verify Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //User data
        req.user = decoded;

        //continue to next middleware route
        next();
    }catch(error) {
        return res.status(500).json({
            sucess: false,
            message: "Internal Server Error"
        })
    }
};

module.exports = authMiddleware;