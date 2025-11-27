// Test Gemini API
const API_KEY = "AIzaSyBYaY1mS7MvE2ADfL0N51V6M8dY5LKcXnc"; // From .env file
const TARGET_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

async function testGeminiAPI() {
    console.log("Testing Gemini API...");
    console.log("API Key:", API_KEY.substring(0, 10) + "...");

    try {
        const response = await fetch(`${TARGET_URL}?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: "Say 'Hello, I am working!' in Chinese"
                    }]
                }]
            })
        });

        console.log("Response status:", response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error("❌ API Error:", response.status, errorText);
            return false;
        }

        const data = await response.json();
        console.log("✅ API Success!");
        console.log("Response:", data.candidates[0].content.parts[0].text);
        return true;

    } catch (error) {
        console.error("❌ Error:", error.message);
        return false;
    }
}

testGeminiAPI();
