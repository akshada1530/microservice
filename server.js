const express = require("express");
const app = express();

// Required endpoint
app.get("/api/whoami", (req, res) => {
  // Get IP address (handle proxy or localhost)
  const ipaddress = req.headers["x-forwarded-for"]
    ? req.headers["x-forwarded-for"].split(",")[0]
    : req.socket.remoteAddress.replace(/^::ffff:/, "");

  const language = req.headers["accept-language"];
  const software = req.headers["user-agent"];

  res.json({ ipaddress, language, software });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
