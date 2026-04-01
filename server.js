const express = require('express');
const app = express();

// IMPORTANT for deployment
const PORT = process.env.PORT || 3000;

// Home route (HTML page)
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Simple Server</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    margin-top: 50px;
                    background-color: #f4f4f4;
                }
                h1 { color: #333; }
                a {
                    display: block;
                    margin: 10px;
                    color: blue;
                    text-decoration: none;
                    font-size: 18px;
                }
                a:hover {
                    text-decoration: underline;
                }
                .box {
                    background: white;
                    padding: 20px;
                    border-radius: 10px;
                    width: 50%;
                    margin: auto;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h1>Welcome to My Server 🚀</h1>
                <p>This is my practical project using Node.js and Express.</p>

                <h3>Available Routes:</h3>
                <a href="/about">About Page</a>
                <a href="/api/data">View API Data (JSON)</a>

                <p><b>Name:</b> Murali</p>
                <p><b>Course:</b> Artificial Intelligence of Things</p>
            </div>
        </body>
        </html>
    `);
});

// About route (HTML)
app.get('/about', (req, res) => {
    res.send(`
        <html>
        <body style="font-family: Arial; text-align: center; margin-top: 50px;">
            <h1>About This Project</h1>
            <p>This server is built using Node.js and Express.</p>
            <p>It handles routes and returns HTML & JSON responses.</p>
            <a href="/">Go Back Home</a>
        </body>
        </html>
    `);
});

// API route (JSON)
app.get('/api/data', (req, res) => {
    res.json({
        name: "Murali",
        course: "Artificial Intelligence of Things",
        project: "Simple Server"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});