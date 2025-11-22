const express = require("express");
const app =express();

app.get("/",(req,res)=>{
    res.send("Backend is working");
});
app.get("/info", (req, res) => {
    res.json({
        message: "Fullstack journey started",
        language: "JavaScript",
        backend: "Express",
        status: "locked in 🔒"
    });
});

app.listen(3000,()=>{
    console.log("server running at http://localhost:3000");}
);