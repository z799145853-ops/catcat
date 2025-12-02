
const PROXY_URL = "http://localhost:3001/api/chat";

async function testProxy() {
    console.log("Testing Local Proxy...");
    try {
        const response = await fetch(PROXY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "deepseek-ai/DeepSeek-V2.5",
                messages: [
                    { role: "user", content: "Say 'Proxy Works' in Chinese." }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const text = await response.text();
            console.error("Proxy Error:", response.status, text);
        } else {
            const data = await response.json();
            console.log("Success:", data);
            if (data.choices && data.choices.length > 0) {
                console.log("Content:", data.choices[0].message.content);
            } else {
                console.log("No choices returned:", data);
            }
        }
    } catch (error) {
        console.error("Network Error:", error);
    }
}

testProxy();
