const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// In-memory storage (resets on server restart)
let votes = {};
let liveFeed = [];

// Initialize votes for all KOLs
const kolNames = [
    "Cupsey", "Cented", "Jijo", "ansem", "Sheep", "Coler", 
    "Dior", "Chester", "Kev", "Pow", "dvces", "slingoor", 
    "cuh", "jazz", "marcell", "keano", "kadenox", "ataberk", 
    "nikolas", "the doc"
];

kolNames.forEach(name => {
    votes[name] = { love: 0, hate: 0, larp: 0 };
});

// API Routes
app.get('/api/votes', (req, res) => {
    res.json(votes);
});

app.post('/api/vote', (req, res) => {
    const { name, type } = req.body;
    
    if (!votes[name] || !['love', 'hate', 'larp'].includes(type)) {
        return res.status(400).json({ error: 'Invalid vote' });
    }
    
    votes[name][type] += 1;
    
    liveFeed.unshift({ name, type, time: Date.now() });
    liveFeed = liveFeed.slice(0, 25);
    
    res.json({ success: true, votes: votes[name] });
});

app.get('/api/feed', (req, res) => {
    res.json(liveFeed);
});

// Serve the main HTML file at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'ratemykol.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
