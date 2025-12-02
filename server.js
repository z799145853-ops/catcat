import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

import 'dotenv/config'; // Load .env file

// Enable CORS for frontend
app.use(cors());
app.use(express.json());

const API_KEY = process.env.VITE_GEMINI_API_KEY; // Use key from .env
const TARGET_URL = "https://api.deepseek.com/v1/chat/completions";

app.post('/api/chat', async (req, res) => {
    console.log("Proxy received request");
    try {
        const response = await fetch(TARGET_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify(req.body)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Target API Error:", response.status, errorText);
            return res.status(response.status).send(errorText);
        }

        const data = await response.json();
        console.log("DeepSeek API Success");
        console.log("Full response:", JSON.stringify(data, null, 2));
        res.json(data);
    } catch (error) {
        console.error("Proxy Error:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
