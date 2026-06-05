const express = require('express');
const { Log } = require('./logger');
const app =express();
const PORT =3000;
app.use(express.json());
app.use((req, res, next) =>{
    Log("backend", "info", "middleware", `Intercepted request: ${req.method} to path ${req.url}`);
    next();
});
app.get('/api/profile', (req, res) => {
    Log("backend", "info", "route", "Profile data accessed successfully.");
    res.status(200).json({ status: "success", username: "rayalakavya"});   
});app.get('/api/database-test', (req, res) =>{
    Log("backend", "fatal", "db", "Critical database connection failure.");
    res.status(500).json({ error: "Internal Databse Connection Error"});
});
app.listen(PORT, () => {
    console.log(`Your local server is up and running at http://localhost:${PORT}`);
    Log("backend", "debug", "auth", "Application successfully booted up on port "+PORT);
});