const express = require('express')
const cors = require('cors')

const app = express();

app.use(cors());
app.get('/', (req, res) => {
    res.send("Header Parser Microservice is running")
});

app.get('/api/whoami', (req, res) => {
    const ip =req.ip;
    const language = req.headers["accept-language"]
    const software = req.headers["user-agent"]

    res.json({
        ipaddress: ip,
        language: language,
        software: software,
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server Running on port ${port}`);
})
