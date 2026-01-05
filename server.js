const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// MIDDLEWARE: These are the connectors
app.use(cors()); // Allows external files (your HTML) to access this server
app.use(express.json()); // Allows server to read JSON data sent from HTML

// HISTORY STORAGE (In-memory)
let calculationHistory = [];

// ROUTE 1: CALCULATE
// Frontend hits: http://localhost:3000/calculate
app.post('/calculate', (req, res) => {
    const { num1, num2, operation } = req.body;

    // Math Logic
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let result;

    switch(operation) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '/': result = n2 !== 0 ? n1 / n2 : 'Error'; break;
        default: return res.status(400).json({ error: 'Invalid operation' });
    }

    // Save to history
    calculationHistory.unshift({ num1, num2, operation, result });

    // Send Result back to frontend
    res.json({ result });
});

// ROUTE 2: GET HISTORY
app.get('/history', (req, res) => {
    res.json(calculationHistory);
});

// START SERVER
app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});