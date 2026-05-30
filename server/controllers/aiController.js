const { GoogleGenerativeAI } = require("@google/generative-ai");

const chatWithAI = async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, message: "Message is required" });
        }

        console.log("Checking API Key on request:", process.env.GEMINI_API_KEY ? "EXISTS" : "MISSING");
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ 
                success: false, 
                message: "GEMINI_API_KEY is missing in server environment variables." 
            });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        
        // We use gemini-2.5-flash as it is fast and ideal for chat
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const systemInstruction = `
        Bạn là một giáo viên Tiếng Anh nhiệt tình, dễ thương và rất am hiểu trên nền tảng EnglishHub.
        Nhiệm vụ của bạn là giúp học sinh học Tiếng Anh, giải đáp thắc mắc ngữ pháp, từ vựng, hoặc dịch thuật.
        Luôn trả lời ngắn gọn, súc tích (dưới 200 từ), sử dụng emoji để thân thiện hơn.
        Nếu học sinh hỏi câu không liên quan đến Tiếng Anh hoặc học tập, hãy từ chối khéo léo và điều hướng họ quay lại việc học.
        `;

        // Format history for Gemini API
        // Gemini expects format: { role: "user" | "model", parts: [{ text: "..." }] }
        const formattedHistory = history ? history.map(msg => ({
            role: msg.sender === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
        })) : [];

        // Prepend system instruction as the first user message if history is empty, 
        // or we can just send it as part of the new message context.
        // For gemini-1.5-flash, we can actually pass systemInstruction directly in the model config, but let's pass it cleanly in the chat.
        
        const chatSession = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: `SYSTEM INSTRUCTION: ${systemInstruction}\n\nPlease acknowledge and act as this persona from now on.` }],
                },
                {
                    role: "model",
                    parts: [{ text: "Vâng thưa bạn, mình đã sẵn sàng làm gia sư Tiếng Anh của bạn trên EnglishHub! Mình có thể giúp gì cho bạn hôm nay? 😊" }],
                },
                ...formattedHistory
            ],
        });

        const result = await chatSession.sendMessage(message);
        const responseText = result.response.text();

        res.json({
            success: true,
            reply: responseText
        });

    } catch (err) {
        console.error("AI Error:", err);
        res.status(500).json({ success: false, message: "Failed to communicate with AI" });
    }
};

module.exports = {
    chatWithAI
};
