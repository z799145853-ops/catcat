import OpenAI from "openai";

// Replace with your actual key for testing if needed, or read from env
const API_KEY = "sk-ZuE3sDyp2AT0AbMWbJloWVMnoVHs5dQUrULvhX0UhhZ1ZbbU";

async function test() {
    const openai = new OpenAI({
        apiKey: API_KEY,
        baseURL: "https://api.moonshot.cn/v1",
    });

    try {
        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: "Hello, are you Kimi?" }],
            model: "moonshot-v1-8k",
        });

        console.log("Success:", completion.choices[0].message.content);
    } catch (error) {
        console.error("Error:", error.message);
    }
}

test();
