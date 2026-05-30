const errorMiddleware = (
    err,
    req,
    res,
    next
) => {
    console.log(err);

    res.status(500).json({
        success: false,
        message: "Server error",
    });
};

module.exports =
    errorMiddleware;