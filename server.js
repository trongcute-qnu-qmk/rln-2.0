import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Phục vụ file giao diện (HTML, JS, CSS) trực tiếp từ máy chủ
app.use(express.static(__dirname));

// In-memory store for Demo Jobs
const demoJobs = {};

const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN ? process.env.REPLICATE_API_TOKEN.trim() : null;

// --- DATABASE LOGIC ---
const DB_FILE = path.resolve(__dirname, 'db.json');
const MAX_TOKENS = 5;

function getDb() {
    if (!fs.existsSync(DB_FILE)) return {};
    try {
        return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch {
        return {};
    }
}

function saveDb(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function getUserTokens(deviceId) {
    const db = getDb();
    // Use local Date to format YYYY-MM-DD
    const today = new Date().toISOString().split('T')[0];
    
    if (!db[deviceId]) {
        db[deviceId] = { tokens: MAX_TOKENS, lastReset: today };
        saveDb(db);
    } else if (db[deviceId].lastReset !== today) {
        db[deviceId].tokens = MAX_TOKENS;
        db[deviceId].lastReset = today;
        saveDb(db);
    }
    
    return db[deviceId].tokens;
}

function deductToken(deviceId) {
    const db = getDb();
    if (db[deviceId] && db[deviceId].tokens > 0) {
        db[deviceId].tokens -= 1;
        saveDb(db);
        return db[deviceId].tokens;
    }
    return -1;
}

// --- ENDPOINTS ---

// 0. Lấy thông tin User
app.get('/api/user/:deviceId', (req, res) => {
    const tokens = getUserTokens(req.params.deviceId);
    res.json({ tokens: tokens, maxTokens: MAX_TOKENS });
});

// 1. Generate Video Endpoint
app.post('/api/generate', async (req, res) => {
    const { prompt, deviceId, isDemoMode } = req.body;
    
    if (!deviceId) {
        return res.status(400).json({ error: 'Thiếu Device ID' });
    }

    if (!prompt) {
        return res.status(400).json({ error: 'Vui lòng nhập mô tả (prompt)' });
    }

    const currentTokens = getUserTokens(deviceId);
    if (currentTokens <= 0) {
        return res.status(403).json({ error: 'Bạn đã hết lượt tạo video hôm nay. Vui lòng quay lại vào ngày mai!' });
    }

    // --- XỬ LÝ CHẾ ĐỘ DEMO ---
    if (isDemoMode) {
        const demoJobId = 'demo_' + Date.now();
        demoJobs[demoJobId] = { progress: 0 };
        
        const remainingTokens = deductToken(deviceId);
        return res.json({
            message: 'Đã gửi yêu cầu AI (Chế độ Demo) thành công',
            jobId: demoJobId,
            remainingTokens: remainingTokens
        });
    }
    // --- KẾT THÚC DEMO ---

    if (!REPLICATE_API_TOKEN) {
        return res.status(401).json({ error: 'Chưa cấu hình REPLICATE_API_TOKEN trong file .env. Vui lòng mở file .env và điền API Key của bạn vào.' });
    }

    try {
        // Gọi API của Replicate - Dùng model Hunyuan Video (Model AI mạnh nhất hiện tại)
        const response = await fetch('https://api.replicate.com/v1/predictions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${REPLICATE_API_TOKEN}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                version: "847dfa8b01e739637fc76f480ede0c1d76408e1d694b830b5dfb8e547bf98405",
                input: {
                    prompt: prompt,
                    aspect_ratio: "16:9"
                }
            })
        });

        const data = await response.json();

        if (response.status !== 201) {
            return res.status(500).json({ error: data.detail || 'Lỗi khi gọi Replicate API' });
        }

        // CHỈ TRỪ TOKEN KHI REPLICATE TRẢ VỀ 201 CREATED (Thành công gửi lệnh)
        const remainingTokens = deductToken(deviceId);

        // Trả về jobId (chính là prediction id của Replicate)
        res.json({
            message: 'Đã gửi yêu cầu AI thành công',
            jobId: data.id,
            remainingTokens: remainingTokens
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi kết nối từ Backend sang Replicate' });
    }
});

// 2. Poll Status Endpoint
app.get('/api/status/:id', async (req, res) => {
    const jobId = req.params.id;

    // --- XỬ LÝ CHẾ ĐỘ DEMO ---
    if (jobId.startsWith('demo_')) {
        if (!demoJobs[jobId]) {
            return res.status(404).json({ error: 'Không tìm thấy tiến trình Demo' });
        }
        
        demoJobs[jobId].progress += 15; // Mỗi lần check tăng 15%
        let currentProgress = demoJobs[jobId].progress;
        
        if (currentProgress >= 100) {
            return res.json({
                jobId: jobId,
                status: 'completed',
                progress: 100,
                // Trả về một video sample cực đẹp từ Google Cloud Storage
                resultUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
            });
        } else {
            return res.json({
                jobId: jobId,
                status: 'processing',
                progress: Math.min(currentProgress, 99),
                resultUrl: null
            });
        }
    }
    // --- KẾT THÚC DEMO ---
    
    if (!REPLICATE_API_TOKEN) {
        return res.status(401).json({ error: 'Chưa cấu hình REPLICATE_API_TOKEN trong file .env!' });
    }

    try {
        const response = await fetch(`https://api.replicate.com/v1/predictions/${jobId}`, {
            headers: {
                'Authorization': `Bearer ${REPLICATE_API_TOKEN}`
            }
        });

        const data = await response.json();

        if (response.status !== 200) {
            return res.status(500).json({ error: data.detail || 'Lỗi khi kiểm tra tiến trình' });
        }

        let progress = 0;
        let status = 'processing';
        let resultUrl = null;

        if (data.status === 'starting') {
            progress = 10;
        } else if (data.status === 'processing') {
            // Replicate doesn't give precise % during generation, fake a curve or set to 50%
            progress = 50; 
        } else if (data.status === 'succeeded') {
            progress = 100;
            status = 'completed';
            // Zeroscope/Hunyuan returns an array of output URLs or a string
            resultUrl = Array.isArray(data.output) ? data.output[0] : data.output;
        } else if (data.status === 'failed' || data.status === 'canceled') {
            return res.status(500).json({ error: 'Quá trình render AI bị lỗi hoặc bị hủy.' });
        }

        res.json({
            jobId: jobId,
            status: status,
            progress: progress,
            resultUrl: resultUrl
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Lỗi kết nối kiểm tra tiến trình' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Ricky AI (Core API) is running on http://localhost:${PORT}`);
});

// Keep process alive explicitly
setInterval(() => {}, 1000 * 60 * 60);
