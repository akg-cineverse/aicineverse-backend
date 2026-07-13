require('dotenv').config();
const express = require('express');
const app = express();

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