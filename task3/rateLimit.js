const express = require("express");

const app = express();

const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 2 * 60 * 1000,
  max: 5,
  handler: (req, res) => {
    res.set({
      "X-RateLimit-Limit": 5,
      "X-RateLimit-Remaining": 0,
      "X-RateLimit-Reset": Date.now() + 2 * 60 * 1000,
    });
    res.status(429).json({
      message:
        "Too many requests from this IP, please try again after 2 minutes",
    });
  },
  standardHeaders: true, //set real time rate limit info in the headers
  legacyHeaders: false, //Disables old X-RateLimit headers because setting them yourself.
});

app.use(limiter);

app.get("/", (req, res) => {
  res.send("App is running with rate limit");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
