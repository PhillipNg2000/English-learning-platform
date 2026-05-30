const Vocabulary = require("../models/Vocabulary");

// 1. Lấy danh sách từ vựng của người dùng đang đăng nhập
const getVocabs = async (req, res) => {
    try {
        // req.user được middleware xác thực đính kèm vào (chúng ta sẽ cài đặt nó ở file Route)
        const userId = req.user.id;
        
        // Tìm tất cả từ vựng có trường user trùng với ID của người dùng này
        // .sort({ createdAt: -1 }) để sắp xếp từ mới thêm lên đầu
        const vocabs = await Vocabulary.find({ user: userId }).sort({ createdAt: -1 });

        res.json({
            success: true,
            vocabs: vocabs,
        });
    } catch (error) {
        console.log("Lỗi khi lấy danh sách từ vựng:", error);
        res.status(500).json({ success: false, message: "Lỗi Server" });
    }
};

// 2. Thêm từ vựng mới
const createVocab = async (req, res) => {
    try {
        const userId = req.user.id;
        const { word, meaning, exampleSentence } = req.body;

        // Tạo một dữ liệu từ vựng mới
        const newVocab = new Vocabulary({
            user: userId,
            word: word,
            meaning: meaning,
            exampleSentence: exampleSentence
        });

        // Lưu vào Database
        await newVocab.save();

        res.status(201).json({
            success: true,
            message: "Thêm từ vựng thành công!",
            vocab: newVocab // Trả về từ vựng vừa tạo để Frontend hiển thị ngay
        });
    } catch (error) {
        console.log("Lỗi khi thêm từ vựng:", error);
        res.status(500).json({ success: false, message: "Lỗi Server" });
    }
};

// 3. Cập nhật từ vựng (ví dụ: đánh dấu đã thuộc)
const updateVocab = async (req, res) => {
    try {
        // Lấy ID của từ vựng từ đường dẫn (URL)
        const vocabId = req.params.id;
        
        // Lấy các dữ liệu cần cập nhật từ người dùng gửi lên
        const { word, meaning, exampleSentence, isMemorized } = req.body;

        // Tìm từ vựng theo ID và cập nhật. 
        // { new: true } giúp trả về kết quả là dữ liệu MỚI sau khi đã cập nhật xong.
        const updatedVocab = await Vocabulary.findByIdAndUpdate(
            vocabId,
            { word, meaning, exampleSentence, isMemorized },
            { new: true } 
        );

        if (!updatedVocab) {
            return res.status(404).json({ success: false, message: "Không tìm thấy từ vựng này" });
        }

        res.json({
            success: true,
            message: "Cập nhật thành công!",
            vocab: updatedVocab
        });
    } catch (error) {
        console.log("Lỗi khi cập nhật từ vựng:", error);
        res.status(500).json({ success: false, message: "Lỗi Server" });
    }
};

// 4. Xóa từ vựng
const deleteVocab = async (req, res) => {
    try {
        const vocabId = req.params.id;

        const deletedVocab = await Vocabulary.findByIdAndDelete(vocabId);

        if (!deletedVocab) {
            return res.status(404).json({ success: false, message: "Không tìm thấy từ vựng này" });
        }

        res.json({
            success: true,
            message: "Đã xóa từ vựng thành công!"
        });
    } catch (error) {
        console.log("Lỗi khi xóa từ vựng:", error);
        res.status(500).json({ success: false, message: "Lỗi Server" });
    }
};

// Xuất các hàm này ra để file Route có thể sử dụng
module.exports = {
    getVocabs,
    createVocab,
    updateVocab,
    deleteVocab
};
