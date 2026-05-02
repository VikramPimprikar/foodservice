const http = require("http");

const PORT = 3001;

const server = http.createServer((req, res) => {
  if (req.url === "/foods") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify([
      { id: 1, name: "Pizza", price: 199 },
      { id: 2, name: "Burger", price: 99 },
      { id: 3, name: "Pasta", price: 149 }
    ]));
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Food Microservice Running");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});

// keeps process alive
setInterval(() => {}, 1000);