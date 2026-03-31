var jwt = require('jsonwebtoken');
exports.auth = async (req, res, next) => {
    try {

        var token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                status: "fail",
                message: "token required"
            });
        }

        var decode = await jwt.verify(token, "cdmi");

        req.user = decode;

        next();

    } catch (error) {

        res.status(401).json({
            status: "fail",
            message: "invalid token"
        });

    }
}