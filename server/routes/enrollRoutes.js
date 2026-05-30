const express = require(
    "express"
);

const router =
    express.Router();

const {
    enrollCourse,
    getMyCourses,
    completeLesson,
    getDashboardStats,
} = require(
    "../controllers/enrollController"
);

const authMiddleware =
    require(
        "../middleware/authMiddleware"
    );

// ENROLL COURSE

router.post(
    "/enroll",
    authMiddleware,
    enrollCourse
);

// GET MY COURSES

router.get(
    "/my-courses",
    authMiddleware,
    getMyCourses
);

// COMPLETE LESSON

router.post(
    "/complete-lesson",
    authMiddleware,
    completeLesson
);

// DASHBOARD STATS

router.get(
    "/dashboard-stats",
    authMiddleware,
    getDashboardStats
);

module.exports = router;