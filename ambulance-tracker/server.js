const express = require('express');
const path = require('path');
const app = express();

// Load EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use express.json()
app.use(express.json());

// Serve /ambulance route
app.get('/ambulance', (req, res) => {
    res.render('ambulance');
});

// Endpoint to log GPS to the terminal
app.post('/log', (req, res) => {
    const { lat, lng } = req.body;
    if (lat !== undefined && lng !== undefined) {
        console.log(`[GPS UPDATE] Ambulance Location: Latitude: ${parseFloat(lat).toFixed(7)}, Longitude: ${parseFloat(lng).toFixed(7)}`);
    }
    res.json({ success: true });
});

// Redirect root to ambulance route
app.get('/', (req, res) => {
    res.redirect('/ambulance');
});

// Start server on port 3001
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Ambulance Tracker Server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT}/ambulance`);
});
