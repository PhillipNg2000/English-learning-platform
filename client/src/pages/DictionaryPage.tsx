import React, { useState, useRef } from "react";
import toast from "react-hot-toast";
import { searchWord, type DictionaryWord } from "../services/dictionaryService";
import { createVocabulary } from "../services/vocabService";
import { useNavigate } from "react-router-dom";

const DictionaryPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<DictionaryWord | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    
    // Tham chiếu đến thẻ <audio> để có thể ra lệnh phát tiếng
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const navigate = useNavigate();

    // 1. Xử lý khi người dùng bấm nút Tìm kiếm
    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        setIsLoading(true);
        setResult(null); // Reset kết quả cũ

        try {
            const data = await searchWord(searchTerm.trim());
            // API trả về 1 mảng các từ đồng âm/đồng nghĩa, ta lấy từ đầu tiên
            if (data && data.length > 0) {
                setResult(data[0]);
            }
        } catch (error: any) {
            // API của Free Dictionary sẽ trả về lỗi 404 nếu không tìm thấy từ
            if (error.response?.status === 404) {
                toast.error("Không tìm thấy từ này trong từ điển!");
            } else {
                toast.error("Đã xảy ra lỗi khi tra từ!");
            }
        } finally {
            setIsLoading(false);
        }
    };

    // 2. Tìm file audio hợp lệ đầu tiên trong danh sách phonetics
    const audioUrl = result?.phonetics?.find(p => p.audio && p.audio.length > 0)?.audio;

    const playAudio = () => {
        if (audioRef.current) {
            audioRef.current.play();
        }
    };

    // 3. Xử lý "Lưu vào Sổ tay Flashcard"
    const handleSaveToFlashcard = async () => {
        if (!result) return;
        setIsSaving(true);
        
        try {
            // Tự động rút trích nghĩa đầu tiên và câu ví dụ đầu tiên để lưu
            const firstMeaning = result.meanings[0];
            const firstDefinition = firstMeaning.definitions[0];
            
            // Vì nghĩa lấy từ API là tiếng Anh (English-English dictionary), 
            // người dùng có thể tự vào Flashcard sửa lại thành tiếng Việt sau nếu muốn.
            const meaningText = `(${firstMeaning.partOfSpeech}) ${firstDefinition.definition}`;
            
            await createVocabulary({
                word: result.word,
                meaning: meaningText,
                exampleSentence: firstDefinition.example || ""
            });
            
            toast.success("Đã bay thẳng vào Sổ tay từ vựng!");
        } catch (error) {
            toast.error("Lỗi khi lưu từ vựng");
        } finally {
            setIsSaving(false);
        }
    };

    // 4. GIAO DIỆN
    return (
        <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in-up">
            <h1 className="text-4xl font-black mb-2 text-center text-slate-800">
                Từ Điển <span className="text-primary-600">Thông Minh</span>
            </h1>
            <p className="text-center text-slate-500 mb-8">
                Tra cứu từ vựng và lưu vào Sổ tay chỉ với 1 cú click
            </p>

            {/* THANH TÌM KIẾM */}
            <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl mx-auto mb-12">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Nhập một từ tiếng Anh (vd: hello, incredible...)"
                    className="flex-1 p-4 text-lg border-2 border-indigo-100 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-500/20 outline-none transition-all shadow-sm"
                />
                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="btn-primary !rounded-2xl px-8 flex items-center justify-center min-w-[120px]"
                >
                    {isLoading ? (
                        <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                    ) : (
                        "Tra Từ"
                    )}
                </button>
            </form>

            {/* KẾT QUẢ TÌM KIẾM */}
            {result && (
                <div className="card-premium p-8 animate-slide-in-up bg-white">
                    {/* Header kết quả */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b pb-6">
                        <div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-2 capitalize">{result.word}</h2>
                            <div className="flex items-center gap-3">
                                <span className="text-primary-600 font-medium text-lg">
                                    {result.phonetics.find(p => p.text)?.text || ""}
                                </span>
                                
                                {/* Nút phát âm thanh */}
                                {audioUrl && (
                                    <>
                                        <button 
                                            onClick={playAudio}
                                            className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-100 hover:scale-110 transition-all"
                                            title="Nghe phát âm"
                                        >
                                            <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </button>
                                        <audio ref={audioRef} src={audioUrl} />
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Nút thao tác nhanh */}
                        <div className="flex gap-2">
                            <button 
                                onClick={handleSaveToFlashcard}
                                disabled={isSaving}
                                className="btn-primary !py-2 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                                </svg>
                                {isSaving ? "Đang lưu..." : "+ Lưu Sổ Tay"}
                            </button>
                            <button 
                                onClick={() => navigate('/flashcards')}
                                className="btn-secondary !py-2"
                                title="Mở Sổ tay"
                            >
                                Mở Sổ
                            </button>
                        </div>
                    </div>

                    {/* Danh sách các nghĩa */}
                    <div className="space-y-8">
                        {result.meanings.map((meaning, idx) => (
                            <div key={idx} className="animate-fade-in delay-100">
                                <div className="flex items-center gap-4 mb-4">
                                    <h3 className="text-xl font-bold italic text-slate-800">
                                        {meaning.partOfSpeech}
                                    </h3>
                                    <div className="flex-1 h-px bg-slate-200"></div>
                                </div>
                                
                                <ul className="space-y-4 pl-4 md:pl-8">
                                    {meaning.definitions.map((def, defIdx) => (
                                        <li key={defIdx} className="list-disc text-slate-700 marker:text-primary-400">
                                            <p className="text-lg leading-relaxed">{def.definition}</p>
                                            {def.example && (
                                                <p className="mt-2 text-slate-500 italic bg-slate-50 p-3 rounded-lg border-l-4 border-indigo-200">
                                                    "{def.example}"
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DictionaryPage;
