const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
  console.log("Home page visited"); // Log to console
  res.send("Hello Krish! 🚀 Your Node.js app is running on Azure App Service.");
});

// Test route
app.get("/test", (req, res) => {
  console.error("Test error triggered"); // Error log
  res.status(500).send("This is a test error log for diagnostics.");
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", time: new Date() });
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
