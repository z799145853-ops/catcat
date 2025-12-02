
const API_KEY = "sk-sicbpfpmyzexhcjmvaouefivczyikjawgmxbkdcsqmimbvbc";
const TARGET_URL = "https://api.siliconflow.cn/v1/chat/completions";

async function testSiliconFlow() {
    console.log("Testing SiliconFlow API...");
    try {
        const response = await fetch(TARGET_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "deepseek-ai/DeepSeek-V2.5", // Testing this model name
                messages: [
                    { role: "user", content: "Say hello in Chinese." }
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

testSiliconFlow();
