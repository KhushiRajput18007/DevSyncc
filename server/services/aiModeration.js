const { GoogleGenerativeAI } = require("@google/generative-ai");

const moderateContent = async (content) => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY not set, skipping AI moderation (auto-approving).");
    return { is_abusive: false, reason: "", confidence: 1 };
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a content moderation assistant. Analyze the following content and detect hate speech, profanity, spam, harassment. Respond ONLY in JSON:
{
  "is_abusive": boolean,
  "reason": string,
  "confidence": number
}

Content: "${content}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up potential markdown formatting in response
    const jsonStr = text.replace(/```json|```/gi, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Moderation Error:", error);
    return { is_abusive: false, reason: "AI Moderation Failed", confidence: 0 };
  }
};

module.exports = { moderateContent };
