/// server.js (Kode yang Benar dan Tersusun Rapi)

import express from 'express';
import { GoogleGenAI } from '@google/genai'; // Impor paket Gemini SDK
import cors from 'cors';
import dotenv from 'dotenv';

// 1. Muat variabel lingkungan
dotenv.config();

const app = express();
app.get('/', (req, res) => {
    res.send('Server Chatbot Gemini Berjalan. Siap menerima permintaan POST di /api/chatbot');
});
const port = 3000;

// 2. Inisialisasi Gemini menggunakan kunci yang telah dimuat
// Catatan: SDK secara otomatis mencari GEMINI_API_KEY
const ai = new GoogleGenAI({}); 

// Middleware untuk memproses JSON body dan mengizinkan CORS
app.use(express.json());
app.use(cors({
    origin: 'http://127.0.0.1:5500' // Pastikan ini sesuai dengan alamat frontend Anda
}));

// Endpoint POST untuk menerima pesan chatbot
app.post('/api/chatbot', async (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
    }

    try {
        const response = await ai.models.generateContent({ // Menggunakan variabel 'ai'
            model: "gemini-2.5-flash", // Model Gemini yang digunakan
            contents: [
                { role: "user", parts: [{ text: `Anda adalah chatbot ramah tentang pariwisata Sulawesi Selatan. Berikan jawaban yang informatif dan singkat. Pertanyaan pengguna: ${message}` }] }
            ],
            config: {
                systemInstruction: "Anda adalah asisten pariwisata Sulawesi Selatan yang ramah dan berpengetahuan luas.",
                maxOutputTokens: 150,
                temperature: 0.7,
            }
        });

        // Ekstrak dan kirim kembali jawaban dari Gemini
        const geminiResponse = response.text;
        res.json({ reply: geminiResponse });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({ error: 'Terjadi kesalahan saat menghubungi layanan Gemini.' });
    }
});

app.listen(port, () => {
    console.log(`Server Gemini Chatbot berjalan di http://localhost:${port}`);
});