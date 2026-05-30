const Course = require("../models/Course");

const createCourse = async(req, res) => {
    try {
        const {
            title,
            description,
            level,
            lessons: lessonsStr,
        } = req.body;

        let lessons = [];
        if (lessonsStr) {
            try {
                lessons = typeof lessonsStr === 'string' ? JSON.parse(lessonsStr) : lessonsStr;
            } catch (e) {
                console.log("Error parsing lessons", e);
            }
        }

        let image;
        if (req.files && Array.isArray(req.files)) {
            const imageFile = req.files.find(f => f.fieldname === 'image');
            if (imageFile) image = imageFile.filename;

            lessons = lessons.map((lesson, index) => {
                const docFile = req.files.find(f => f.fieldname === `lesson_document_${index}`);
                if (docFile) {
                    lesson.documentUrl = docFile.filename;
                }
                return lesson;
            });
        } else if (req.file) {
            image = req.file.filename;
        }

        const newCourse = new Course({
            title,
            description,
            level,
            lessons,
            image,
        });

        await newCourse.save();

        res.json({
            success: true,
            message: "Course created",
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

const getCourses = async(req, res, next) => {
    try {
        const courses = await Course.find();

        res.json({
            success: true,
            courses,
        });
    } catch (err) {
        next(err);
    }
};

const deleteCourse = async (req, res, next) => {
    try {
        const courseId = req.params.id;
        const deletedCourse = await Course.findByIdAndDelete(courseId);
        
        if (!deletedCourse) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }
        
        res.json({ success: true, message: "Course deleted successfully" });
    } catch (err) {
        next(err);
    }
};

const updateCourse = async (req, res, next) => {
    try {
        const courseId = req.params.id;
        const { title, description, level, lessons: lessonsStr } = req.body;

        let lessons = [];
        if (lessonsStr) {
            try {
                lessons = typeof lessonsStr === 'string' ? JSON.parse(lessonsStr) : lessonsStr;
            } catch (e) {
                console.log("Error parsing lessons", e);
            }
        }

        const updateData = { title, description, level };
        // Chỉ cập nhật mảng lessons nếu có gửi lên
        if (lessonsStr) {
            if (req.files && Array.isArray(req.files)) {
                lessons = lessons.map((lesson, index) => {
                    const docFile = req.files.find(f => f.fieldname === `lesson_document_${index}`);
                    if (docFile) {
                        lesson.documentUrl = docFile.filename;
                    }
                    return lesson;
                });
            }
            updateData.lessons = lessons;
        }

        if (req.files && Array.isArray(req.files)) {
            const imageFile = req.files.find(f => f.fieldname === 'image');
            if (imageFile) updateData.image = imageFile.filename;
        } else if (req.file) {
            updateData.image = req.file.filename;
        }

        const updatedCourse = await Course.findByIdAndUpdate(courseId, updateData, { new: true });

        if (!updatedCourse) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        res.json({ success: true, message: "Course updated successfully", course: updatedCourse });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createCourse,
    getCourses,
    deleteCourse,
    updateCourse,
};
