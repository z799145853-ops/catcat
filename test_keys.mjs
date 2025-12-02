
const API_KEYS = [
    "sk-sicbpfpmyzexhcjmvaouefivczyikjawgmxbkdcsqmimbvbc",
    "sk-nsxgrspjrxebidnwhqtyastaitcaiydtcasdzgdiixwyxymh",
    "sk-ewjvhtpjqegxzdnhccbipyvnpxjeeizprpnignbyhtgjwxgp",
    "sk-kfoygivxxaqrwstvcgbgcrhrscfjqdpkgawdvobiimeunqzs"
];
const TARGET_URL = "https://api.siliconflow.cn/v1/chat/completions";

async function testKey(key, index) {
    console.log(`Testing Key #${index + 1}: ...${key.slice(-4)}`);
    try {
        const response = await fetch(TARGET_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${key}`
            },
            body: JSON.stringify({
                model: "deepseek-ai/DeepSeek-V2.5",
                messages: [
                    { role: "user", content: "Hi" }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`❌ Key #${index + 1} Failed:`, response.status, text);
        } else {
            console.log(`✅ Key #${index + 1} Success`);
        }
    } catch (error) {
        console.error(`❌ Key #${index + 1} Network Error:`, error.message);
    }
}

async function runTests() {
    for (let i = 0; i < API_KEYS.length; i++) {
        await testKey(API_KEYS[i], i);
    }
}

runTests();
