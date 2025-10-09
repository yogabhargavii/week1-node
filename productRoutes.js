import express from "express";

const app = express();
app.use(express.json());

const products = [
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "TV", price: 52000 }
];

// Add product
app.post("/", (req, res) => {
    const newProductId = products.length + 1;
    const newProduct = {
        id: newProductId,
        name: "Mobile",
        price: 35000
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Get products
app.get("/", (req, res) => {
    res.json(products);
});

app.listen(3000, () => console.log("Server running on port 3000"));
