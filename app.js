const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Sample O'Level academic years (can be replaced with DB)
const oLevelYears = [
    { grade: "S1", year: 2026 },
    { grade: "S2", year: 2025 },
    { grade: "S3", year: 2024 }
];

// Route to render the page
app.get('/', (req, res) => {
    res.render('index', { years: oLevelYears });
});

// Route to handle "Apply" button submission
app.post('/apply/:grade', (req, res) => {
    const selectedGrade = req.params.grade;
    // Here you can save the application to DB or handle logic
    res.send(`Application submitted for ${selectedGrade}`);
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
