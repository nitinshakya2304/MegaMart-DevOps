const express = require("express");
const app = express();

app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 25000 }
  ]);
});

app.listen(5000, () => console.log("Backend running on port 5000"));

