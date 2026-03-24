const express = require('express');
const multer = require('multer');
const path = require('path');
const { spawn } = require('child_process');
const router = express.Router();

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Upload and Analyze Resume
router.post('/upload', upload.single('resume'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const filePath = req.file.path;

    // Trigger Python Script
    const pythonProcess = spawn('python', [
        path.join(__dirname, '../../ai/analyzer.py'),
        filePath
    ]);

    let dataString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', (code) => {
        if (code !== 0) {
            return res.status(500).json({ message: 'AI Analysis failed' });
        }
        try {
            const results = JSON.parse(dataString);
            res.json({ message: 'Analysis complete', results });
        } catch (err) {
            res.status(500).json({ message: 'Failed to parse AI output' });
        }
    });
});

module.exports = router;
