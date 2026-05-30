const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    fileUrl: {
        type: String, // Tên file được lưu trên server (vd: 12345.pdf) - Cũ
    },
    files: {
        type: [String], // Mảng chứa tên các file mới
        default: [],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Resource", resourceSchema);
