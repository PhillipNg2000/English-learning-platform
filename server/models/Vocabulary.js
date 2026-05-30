const mongoose = require("mongoose");

const vocabularySchema = new mongoose.Schema(
    {
        // Liên kết từ vựng này với một người dùng cụ thể
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        // Từ tiếng Anh
        word: {
            type: String,
            required: true,
            trim: true, // Tự động xóa khoảng trắng ở 2 đầu
        },
        // Nghĩa tiếng Việt
        meaning: {
            type: String,
            required: true,
            trim: true,
        },
        // Câu ví dụ (không bắt buộc)
        exampleSentence: {
            type: String,
            default: "",
        },
        // Đánh dấu đã thuộc hay chưa
        isMemorized: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true, // Tự động thêm 2 trường: createdAt và updatedAt
    }
);

module.exports = mongoose.model("Vocabulary", vocabularySchema);
