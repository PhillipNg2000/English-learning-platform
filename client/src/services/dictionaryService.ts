import axios from "axios";

// 1. ĐỊNH NGHĨA KIỂU DỮ LIỆU (TYPESCRIPT)
// Vì cấu trúc dữ liệu trả về từ API Từ điển khá phức tạp (nhiều tầng lồng nhau), 
// chúng ta cần khai báo chi tiết để TypeScript có thể hiểu và nhắc lệnh cho đúng.

export interface DictionaryPhonetic {
    text?: string;   // Ví dụ: "/həˈləʊ/" (Phiên âm)
    audio?: string;  // Link file âm thanh (.mp3)
}

export interface DictionaryDefinition {
    definition: string; // Giải nghĩa
    example?: string;   // Câu ví dụ
}

export interface DictionaryMeaning {
    partOfSpeech: string; // Loại từ (noun, verb, adjective...)
    definitions: DictionaryDefinition[]; // Danh sách các định nghĩa
}

export interface DictionaryWord {
    word: string; // Từ vựng gốc
    phonetics: DictionaryPhonetic[]; // Danh sách phiên âm và âm thanh
    meanings: DictionaryMeaning[]; // Danh sách các loại từ và nghĩa tương ứng
}

// 2. HÀM GỌI API BÊN THỨ 3
// Lần này chúng ta không gọi vào /api (Backend của mình) nữa, 
// mà chúng ta dùng axios gọi thẳng ra thế giới bên ngoài (api.dictionaryapi.dev)
export const searchWord = async (word: string): Promise<DictionaryWord[]> => {
    // API miễn phí nên không cần truyền Token đăng nhập gì cả
    const response = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    return response.data;
};
