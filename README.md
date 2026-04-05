# 📡 Header Parser Microservice

A simple Node.js API that returns information about the client making the request.

## 🚀 Features
- Get client IP address
- Detect preferred language
- Identify user-agent (software/browser)

## 🛠 Tech Stack
- Node.js
- Express.js

## 📌 API Endpoint

### GET `/api/whoami`

#### Example: http://localhost:3000/api/whoami
#### Response:
```json
{
  "ipaddress": "::1",
  "language": "en-US,en;q=0.9",
  "software": "Mozilla/5.0 ..."
}
