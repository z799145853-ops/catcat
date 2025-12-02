
const API_KEYS = [
    "sk-sicbpfpmyzexhcjmvaouefivczyikjawgmxbkdcsqmimbvbc" // Testing with the first key
];
const TARGET_URL = "https://api.siliconflow.cn/v1/chat/completions";

async function testKimi() {
    console.log("Testing Kimi-K2-Thinking...");
    try {
        const response = await fetch(TARGET_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEYS[0]}`
            },
            body: JSON.stringify({
                model: "moonshotai/Kimi-K2-Thinking", // Testing this specific model
                messages: [
                    { role: "user", content: "Hi" }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const text = await response.text();
            console.error("API Error:", response.status, text);
        } else {
            const data = await response.json();
            console.log("Success:", data);
            console.log("Content:", data.choices[0].message.content);
        }
    } catch (error) {
        console.error("Network Error:", error);
    }
}

testKimi();
