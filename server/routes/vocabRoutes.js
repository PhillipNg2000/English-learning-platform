const express = require("express");
const router = express.Router();

// Nhập (import) 4 hàm xử lý từ nhà bếp Controller mà chúng ta vừa viết ở Bước 2
const {
    getVocabs,
    createVocab,
    updateVocab,
    deleteVocab
} = require("../controllers/vocabController");

// Nhập Middleware kiểm tra đăng nhập. 
// Ai chưa đăng nhập mà gọi API sẽ bị chặn lại ngay ở cửa.
const authMiddleware = require("../middleware/authMiddleware");

// ==========================================
// ĐỊNH NGHĨA CÁC ĐƯỜNG DẪN API (ROUTES)
// ==========================================

// 1. GET /api/vocabularies -> Lấy danh sách từ vựng
router.get("/vocabularies", authMiddleware, getVocabs);

// 2. POST /api/vocabularies -> Thêm từ vựng mới
router.post("/vocabularies", authMiddleware, createVocab);

// 3. PUT /api/vocabularies/:id -> Cập nhật từ vựng có ID cụ thể
router.put("/vocabularies/:id", authMiddleware, updateVocab);

// 4. DELETE /api/vocabularies/:id -> Xóa từ vựng có ID cụ thể
router.delete("/vocabularies/:id", authMiddleware, deleteVocab);

// Xuất file này ra để file index.js tổng có thể dùng
module.exports = router;
