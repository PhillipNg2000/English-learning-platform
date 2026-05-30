const jwt = require(
    "jsonwebtoken"
);

const authMiddleware =
    (req, res, next) => {

        try {

            const authHeader =
                req.headers.authorization;

            if (!authHeader) {

                return res
                    .status(401)
                    .json({
                        success: false,
                        message: "No token",
                    });
            }

            const token =
                authHeader.split(
                    " "
                )[1];

            const decoded =
                jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

            req.user = {
                id: decoded.userId,
                role: decoded.role,
            };

            next();

        } catch (err) {

            console.log(err);

            res.status(401).json({
                success: false,
                message: "Invalid token",
            });
        }
    };

module.exports =
    authMiddleware;