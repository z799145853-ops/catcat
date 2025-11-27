import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "sk-ZuE3sDyp2AT0AbMWbJloWVMnoVHs5dQUrULvhX0UhhZ1ZbbU";

async function test() {
    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log("Success:", result.response.text());
    } catch (error) {
        console.error("Error:", error.message);
    }
}

test();
