const express = require('express');
const cors = require('cors');
const donationsRoutes = require('./routes/donations');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api/donations', donationsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Donation Management API is running',
        timestamp: new Date().toISOString()
    });
});

// Handle 404 for undefined routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Health check available at http://localhost:${PORT}/api/health`);
});