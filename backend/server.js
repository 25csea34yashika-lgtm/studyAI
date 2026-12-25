

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PDF upload settings
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed.'));
        }
    }
});

// Gemini AI connection
let ai;

async function getAI() {
    if (!ai) {
        const { GoogleGenAI } = await import('@google/genai');
        ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }
    return ai;
}

// Home route
app.get('/', (req, res) => {
    res.send('StudyAI Backend is Running!');
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'StudyAI backend is healthy'
    });
});

// AI Assistant
app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    try {
        const gemini = await getAI();

        const response = await gemini.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: message
        });

        res.json({
            reply: response.output_text
        });

    } catch (error) {
        console.error('Chat Error:', error.message);
        res.status(500).json({
            error: 'Unable to get AI response.'
        });
    }
});

// PDF Notes Summarizer
app.post('/api/summarize-pdf', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: 'Please upload a PDF file.'
            });
        }

        const pdfData = await pdfParse(req.file.buffer);
        const gemini = await getAI();

        const response = await gemini.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: `Summarize these study notes in simple language:\n\n${pdfData.text}`
        });

        res.json({
            summary: response.output_text
        });

    } catch (error) {
        console.error('PDF Error:', error.message);
        res.status(500).json({
            error: 'Unable to summarize PDF.'
        });
    }
});


app.post('/api/generate-quiz', async (req, res) => {
    const { topic } = req.body;

    if (!topic || !topic.trim()) {
        return res.status(400).json({
            error: 'Please enter a topic.'
        });
    }

    try {
        const gemini = await getAI();

        const response = await gemini.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: `Create exactly 5 multiple-choice questions about ${topic}.

Return ONLY a valid JSON array. Do not use markdown or code fences.

Use this exact structure:
[
  {
    "question": "Question text",
    "options": [
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "answer": 0
  }
]

The answer must be the zero-based index of the correct option (0, 1, 2, or 3).
Make questions suitable for college students.`
        });

        let quizText = response.output_text.trim();
        quizText = quizText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/, '');

        const quiz = JSON.parse(quizText);

        res.json({ quiz });

    } catch (error) {
        console.error('Quiz Error:', error.message);
        res.status(500).json({
            error: 'Unable to generate quiz. Please try again.'
        });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`StudyAI backend running on port ${PORT}`);
});