import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
    type Vocabulary,
    getVocabularies,
    createVocabulary,
    updateVocabulary,
    deleteVocabulary
} from "../services/vocabService";

const FlashcardPage: React.FC = () => {
    // 1. STATE: Nơi lưu trữ dữ liệu trên giao diện
    const [vocabs, setVocabs] = useState<Vocabulary[]>([]); // Danh sách từ vựng
    const [isLoading, setIsLoading] = useState(true); // Trạng thái đang tải chờ API
    
    // State cho Form thêm từ mới
    const [word, setWord] = useState("");
    const [meaning, setMeaning] = useState("");
    const [example, setExample] = useState("");

    // Hàm gọi API lấy danh sách
    const fetchVocabs = async () => {
        try {
            const data = await getVocabularies();
            setVocabs(data.vocabs); // Đưa dữ liệu lấy được vào state
        } catch (error) {
            toast.error("Lỗi tải danh sách từ vựng");
        } finally {
            setIsLoading(false);
        }
    };

    // 2. EFFECT: Chạy ngay khi trang vừa được mở lên
    useEffect(() => {
        fetchVocabs();
    }, []);


    // 3. HANDLERS: Các hàm xử lý khi người dùng bấm nút
    
    // Xử lý Thêm từ mới
    const handleAddSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // Ngăn trang web bị reload khi submit form
        if (!word.trim() || !meaning.trim()) {
            return toast.error("Vui lòng nhập từ tiếng Anh và nghĩa!");
        }

        try {
            const data = await createVocabulary({
                word,
                meaning,
                exampleSentence: example
            });
            
            // Cập nhật giao diện: Thêm từ mới vào đầu danh sách hiện tại
            setVocabs([data.vocab, ...vocabs]);
            
            // Xóa rỗng Form
            setWord("");
            setMeaning("");
            setExample("");
            toast.success("Đã thêm từ vựng mới!");
        } catch (error) {
            toast.error("Không thể thêm từ vựng");
        }
    };

    // Xử lý Xóa
    const handleDelete = async (id: string) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa từ này?")) return;

        try {
            await deleteVocabulary(id);
            // Xóa từ đó khỏi state để giao diện tự cập nhật (không cần gọi lại API GET)
            setVocabs(vocabs.filter(v => v._id !== id));
            toast.success("Đã xóa!");
        } catch (error) {
            toast.error("Lỗi khi xóa");
        }
    };

    // Xử lý Đánh dấu đã thuộc
    const handleToggleMemorized = async (id: string, currentStatus: boolean) => {
        try {
            const data = await updateVocabulary(id, { isMemorized: !currentStatus });
            // Cập nhật lại từ vựng đó trong state
            setVocabs(vocabs.map(v => v._id === id ? data.vocab : v));
            toast.success(currentStatus ? "Đã đánh dấu CHƯA thuộc" : "Đã đánh dấu THUỘC!");
        } catch (error) {
            toast.error("Lỗi cập nhật");
        }
    };

    // 4. GIAO DIỆN (UI)
    return (
        <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in-up">
            <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent gradient-text">
                Sổ Tay Từ Vựng
            </h1>

            {/* FORM THÊM TỪ MỚI */}
            <div className="card-premium p-6 mb-10 max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold mb-4">Thêm từ mới</h2>
                <form onSubmit={handleAddSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Từ tiếng Anh *"
                            value={word}
                            onChange={(e) => setWord(e.target.value)}
                            className="p-3 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Nghĩa tiếng Việt *"
                            value={meaning}
                            onChange={(e) => setMeaning(e.target.value)}
                            className="p-3 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                    </div>
                    <input
                        type="text"
                        placeholder="Câu ví dụ (không bắt buộc)"
                        value={example}
                        onChange={(e) => setExample(e.target.value)}
                        className="p-3 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                    <button type="submit" className="btn-primary mt-2">
                        + Thêm vào sổ tay
                    </button>
                </form>
            </div>

            {/* DANH SÁCH FLASHCARD */}
            {isLoading ? (
                <div className="text-center text-gray-500">Đang tải dữ liệu...</div>
            ) : vocabs.length === 0 ? (
                <div className="text-center text-gray-500">Sổ tay của bạn đang trống! Hãy thêm từ mới.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vocabs.map((v) => (
                        <div key={v._id} className={`card-premium p-6 relative flex flex-col ${v.isMemorized ? 'opacity-60 bg-green-50' : ''}`}>
                            {/* Nút Xóa (Góc trên bên phải) */}
                            <button 
                                onClick={() => handleDelete(v._id)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
                                title="Xóa từ này"
                            >
                                ✕
                            </button>

                            <div className="mb-4">
                                <h3 className="text-2xl font-bold text-primary-600 mb-1">{v.word}</h3>
                                <p className="text-lg font-medium text-gray-700">{v.meaning}</p>
                            </div>
                            
                            {v.exampleSentence && (
                                <div className="mb-6 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 italic">
                                    "{v.exampleSentence}"
                                </div>
                            )}

                            {/* Nút toggle trạng thái (Đẩy xuống dưới cùng) */}
                            <div className="mt-auto">
                                <button
                                    onClick={() => handleToggleMemorized(v._id, v.isMemorized)}
                                    className={`w-full py-2 rounded-lg font-medium transition-colors ${
                                        v.isMemorized 
                                        ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                                        : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                                    }`}
                                >
                                    {v.isMemorized ? '✓ Đã thuộc' : 'Chưa thuộc'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FlashcardPage;
