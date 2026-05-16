const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrdW1hci5nMjUwOTIwMDRAZ21haWwuY29tIiwiZXhwIjoxNzc4OTI5NTY4LCJpYXQiOjE3Nzg5Mjg2NjgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0NmFiNzBjMC05NTNkLTQxM2YtOGM0My0zMTNkNmRhZjcxMjQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrZWVydGhhbmEgayIsInN1YiI6ImFiOWM1ZTNlLTlmNGYtNDE1ZC1hNzhkLTVjNGQ1YzJkOThkZiJ9LCJlbWFpbCI6Imt1bWFyLmcyNTA5MjAwNEBnbWFpbC5jb20iLCJuYW1lIjoia2VlcnRoYW5hIGsiLCJyb2xsTm8iOiIyMm1pYzAwOTAiLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiJhYjljNWUzZS05ZjRmLTQxNWQtYTc4ZC01YzRkNWMyZDk4ZGYiLCJjbGllbnRTZWNyZXQiOiJ5a1JuSkRRUXJKVmZhSEN4In0.JYwRZzQOV7PVsyy7DiyIHPSkrqY-ppvMXLZDY3Z6MXY"

async function Log(stack, level, packageName, message) {
  const response = await fetch(
    "http://4.224.186.213/evaluation-service/logs",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + TOKEN
      },
      body: JSON.stringify({
        stack: stack,
        level: level,
        package: packageName,
        message: message
      })
    }
  );
  const data = await response.json();
  console.log(data);
}

module.exports = { Log };