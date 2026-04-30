const express = require("express");
const app = express();

app.use(express.json());

const items = [
  { id: 1, name: "Hat", price: 100, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Shirt", price: 50, image: "https://via.placeholder.com/150" }
];

app.get("/catalog", (req, res) => {
  res.json(items);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("API rodando");
});
