import api from "./api";

type ChatMessage = {
    sender: "user" | "ai";
    text: string;
};

export const chatWithAITutor = async (message: string, history: ChatMessage[]) => {
    try {
        const response = await api.post("/ai/chat", { message, history });
        return response.data;
    } catch (err: any) {
        throw new Error(err.response?.data?.message || "Something went wrong communicating with the AI.");
    }
};
