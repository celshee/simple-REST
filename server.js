const express = require("express");
const app = express();
const PORT = 5000;

const cors = require("cors");
app.use(cors());


app.use(express.json());


let items = [];
let idCounter = 1;


app.post("/items", (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const newItem = { id: idCounter++, name };
    items.push(newItem);
    res.status(201).json(newItem);
});


app.get("/items", (req, res) => {
    res.json(items);
});


app.get("/items/:id", (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
});


app.put("/items/:id", (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ error: "Item not found" });

    const { name } = req.body;
    if (name) item.name = name;

    res.json(item);
});


app.delete("/items/:id", (req, res) => {
    const index = items.findIndex(i => i.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Item not found" });

    const deleted = items.splice(index, 1);
    res.json({ message: "Item deleted", deleted });
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
