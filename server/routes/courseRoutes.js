const express = require(
    "express"
);

const router =
    express.Router();

const {
    createCourse,
    getCourses,
    deleteCourse,
    updateCourse,
} = require(
    "../controllers/courseController"
);

const authMiddleware =
    require(
        "../middleware/authMiddleware"
    );

const adminMiddleware =
    require(
        "../middleware/adminMiddleware"
    );

const upload =
    require(
        "../middleware/uploadMiddleware"
    );

router.post(
    "/courses",
    authMiddleware,
    adminMiddleware,
    upload.any(),
    createCourse
);

router.get(
    "/courses",
    getCourses
);

router.delete(
    "/courses/:id",
    authMiddleware,
    adminMiddleware,
    deleteCourse
);

router.put(
    "/courses/:id",
    authMiddleware,
    adminMiddleware,
    upload.any(),
    updateCourse
);

module.exports = router;
