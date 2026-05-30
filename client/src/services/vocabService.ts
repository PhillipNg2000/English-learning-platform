import api from "./api";

// Khai báo kiểu dữ liệu (Type) cho từ vựng để TypeScript hỗ trợ gợi ý code
export interface Vocabulary {
    _id: string; // ID tự tạo của MongoDB luôn có dấu gạch dưới
    word: string;
    meaning: string;
    exampleSentence?: string; // Dấu ? nghĩa là có thể có hoặc không
    isMemorized: boolean;
    createdAt?: string;
    updatedAt?: string;
}

// 1. Gọi API lấy danh sách từ vựng
export const getVocabularies = async () => {
    // Gọi phương thức GET tới đường dẫn "/vocabularies"
    const response = await api.get("/vocabularies");
    // Dữ liệu Server trả về nằm trong response.data
    return response.data; 
};

// 2. Gọi API thêm từ vựng mới
export const createVocabulary = async (vocabData: { word: string; meaning: string; exampleSentence?: string }) => {
    // Gọi POST và gửi kèm gói hàng (vocabData)
    const response = await api.post("/vocabularies", vocabData);
    return response.data;
};

// 3. Gọi API cập nhật từ vựng (Sửa nghĩa, đánh dấu đã thuộc...)
// Partial<Vocabulary> nghĩa là không bắt buộc phải gửi toàn bộ các trường, gửi trường nào sửa trường đó
export const updateVocabulary = async (id: string, vocabData: Partial<Vocabulary>) => {
    const response = await api.put(`/vocabularies/${id}`, vocabData);
    return response.data;
};

// 4. Gọi API xóa từ vựng
export const deleteVocabulary = async (id: string) => {
    const response = await api.delete(`/vocabularies/${id}`);
    return response.data;
};
