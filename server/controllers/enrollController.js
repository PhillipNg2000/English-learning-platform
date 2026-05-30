const User = require(
    "../models/User"
);

// ENROLL COURSE

const enrollCourse =
    async(req, res) => {

        try {

            const { courseId } =
                req.body;

            if (!courseId) {
                return res
                    .status(400)
                    .json({
                        success: false,
                        message: "courseId is required",
                    });
            }

            const user =
                await User.findById(
                    req.user.id
                );

            // USER NOT FOUND

            if (!user) {

                return res
                    .status(404)
                    .json({
                        success: false,
                        message: "User not found",
                    });
            }

            // CHECK ALREADY ENROLLED

            if (
                user.enrolledCourses.some(
                    (enrolledCourse) => {
                        const existingCourseId = enrolledCourse.course || enrolledCourse;
                        return existingCourseId.toString() === courseId.toString();
                    }
                )
            ) {

                return res
                    .status(400)
                    .json({
                        success: false,
                        message: "Already enrolled",
                    });
            }

            // ADD COURSE

            user.enrolledCourses.push({
                course: courseId,
                completedLessons: [],
            });

            await user.save();

            res.json({
                success: true,
                message: "Course enrolled",
            });

        } catch (err) {

            console.log(err);

            res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    };

// GET MY COURSES

const getMyCourses =
    async(req, res) => {

        try {

            const user =
                await User.findById(
                    req.user.id
                ).populate(
                    "enrolledCourses.course"
                );

            if (!user) {

                return res
                    .status(404)
                    .json({
                        success: false,
                        message: "User not found",
                    });
            }

            res.json({
                success: true,
                courses: user.enrolledCourses,
            });

        } catch (err) {

            console.log(err);

            res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    };

// COMPLETE LESSON

const completeLesson =
    async (req, res) => {

        try {

            const {
                courseId,
                lessonIndex,
            } = req.body;

            const user =
                await User.findById(
                    req.user.id
                );

            const enrolledCourse =
                user.enrolledCourses.find(
                    (item) =>
                        item.course.toString() ===
                        courseId
                );

            if (!enrolledCourse) {

                return res
                    .status(404)
                    .json({
                        success: false,
                        message:
                            "Course not enrolled",
                    });
            }

            // avoid duplicate

            if (
                !enrolledCourse.completedLessons.includes(
                    lessonIndex
                )
            ) {

                enrolledCourse.completedLessons.push(
                    lessonIndex
                );
            }

            await user.save();

            res.json({
                success: true,
                message:
                    "Lesson completed",
            });

        } catch (err) {

            console.log(err);

            res.status(500).json({
                success: false,
                message:
                    "Server error",
            });
        }
    };

// GET DASHBOARD STATS

const getDashboardStats =
    async (req, res) => {

        try {

            const user =
                await User.findById(
                    req.user.id
                ).populate(
                    "enrolledCourses.course"
                );

            if (!user) {
                return res
                    .status(404)
                    .json({
                        success: false,
                        message: "User not found",
                    });
            }

            const enrolledCourses = user.enrolledCourses || [];

            const totalCourses = enrolledCourses.length;

            let totalLessons = 0;
            let totalCompleted = 0;
            const courseProgress = [];

            enrolledCourses.forEach((enrollment) => {
                if (enrollment.course) {
                    const courseLessons = enrollment.course.lessons?.length || 0;
                    const completed = enrollment.completedLessons?.length || 0;
                    totalLessons += courseLessons;
                    totalCompleted += completed;

                    const progress = courseLessons > 0
                        ? Math.round((completed / courseLessons) * 100)
                        : 0;

                    courseProgress.push({
                        courseId: enrollment.course._id,
                        title: enrollment.course.title,
                        level: enrollment.course.level,
                        totalLessons: courseLessons,
                        completedLessons: completed,
                        progress,
                    });
                }
            });

            const completedCourses = courseProgress.filter(
                (c) => c.progress === 100
            ).length;

            const inProgressCourses = courseProgress.filter(
                (c) => c.progress > 0 && c.progress < 100
            ).length;

            res.json({
                success: true,
                stats: {
                    totalCourses,
                    completedCourses,
                    inProgressCourses,
                    totalLessons,
                    totalCompleted,
                    overallProgress: totalLessons > 0
                        ? Math.round((totalCompleted / totalLessons) * 100)
                        : 0,
                    courseProgress,
                },
            });

        } catch (err) {

            console.log(err);

            res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    };

module.exports = {
    enrollCourse,
    getMyCourses,
    completeLesson,
    getDashboardStats,
};
