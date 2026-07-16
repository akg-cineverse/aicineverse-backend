require('dotenv').config();
const Replicate = require('replicate');
const cors = require('cors');
const express = require('express');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/generate-video', async (req, res) => {
    try {
        const { prompt } = req.body;
        return res.json({
            success: true,
            message: "Prompt received: " + prompt
        });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});


// AI वीडियो जनरेशन एंडपॉइंट (Professional Route)
app.post('/api/generate-video', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ success: false, error: "प्रॉम्प्ट (Prompt) लिखना ज़रूरी है!" });
        }

        // Replicate क्लाइंट को हमारी सीक्रेट की (Key) के साथ शुरू करना
        const replicate = new Replicate({
            auth: process.env.REPLICATE_API_TOKEN,
        });

        res.status(200).json({ success: true, message: "वीडियो जनरेशन शुरू हो गई है!" });

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ success: false, error: "सर्वर में कोई दिक्कत आ गई है।" });
    }
});