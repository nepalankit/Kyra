const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Api is Running");
});

app.get("/api/health", (req, res) => {
  const healthcheck = {
    uptime: process.uptime(),
    status: "Ok",
    message: "Ok",
    memory: process.memoryUsage(),
    timestamp: Date.now(),
  };
  res.json(healthcheck);
});

const port = 3001;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
