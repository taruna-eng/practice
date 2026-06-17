// const express = require('express');
// const app = express();

// // Middleware: Parse JSON request bodies
// app.use(express.json());

// // Route: GET /
// app.get('/', (req, res) => {
//   res.json({ message: "hello world 📚" });
// });

// // Start server:
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });


// const express = require('express');
// const app = express();

// app.use(express.json());

// // In-memory database (array of books):
// let books = [
//   { id: 1, title: "Clean Code", author: "Robert Martin", price: 450, year: 2008 },
//   { id: 2, title: "The Pragmatic Programmer", author: "David Thomas", price: 550, year: 1999 },
//   { id: 3, title: "Node.js in Action", author: "Mike Cantelon", price: 600, year: 2017 }
// ];

// let nextId = 4;

// // GET /books — Get all books
// app.get('/books', (req, res) => {
//   res.json({
//     count: books.length,
//     data: books
//   });
// });

// // GET /books/:id — Get one book
// app.get('/books/:id', (req, res) => {
//   const id = parseInt(req.params.id);
//   const book = books.find(b => b.id === id);

//   if (!book) {
//     return res.status(404).json({ error: `Book with ID ${id} not found` });
//   }

//   res.json(book);
// });

// // POST /books — Create a new book
// app.post('/books', (req, res) => {
//   const { title, author, price, year } = req.body;

//   if (!title || !author) {
//     return res.status(400).json({ error: "Title and author are required" });
//   }

//   const newBook = {
//     id: nextId++,
//     title,
//     author,
//     price: price || 0,
//     year: year || new Date().getFullYear()
//   };

//   books.push(newBook);

//   res.status(201).json({ message: "Book created!", data: newBook });
// });

// // PUT /books/:id — Update a book
// app.put('/books/:id', (req, res) => {
//   const id = parseInt(req.params.id);
//   const index = books.findIndex(b => b.id === id);

//   if (index === -1) {
//     return res.status(404).json({ error: `Book with ID ${id} not found` });
//   }

//   const { title, author, price, year } = req.body;

//   if (!title || !author) {
//     return res.status(400).json({ error: "Title and author are required" });
//   }

//   books[index] = {
//     id,
//     title,
//     author,
//     price: price || 0,
//     year: year || 0
//   };

//   res.json({ message: "Book updated!", data: books[index] });
// });

// // DELETE /books/:id — Delete a book
// app.delete('/books/:id', (req, res) => {
//   const id = parseInt(req.params.id);
//   const index = books.findIndex(b => b.id === id);

//   if (index === -1) {
//     return res.status(404).json({ error: `Book with ID ${id} not found` });
//   }

//   const deleted = books.splice(index, 1)[0];

//   res.json({ message: "Book deleted!", data: deleted });
// });

// // Start server
// app.listen(9000, () =>
//   console.log("📚 Book API on http://localhost:9000")
// );




const express = require('express');
const app = express();

app.use(express.json());

// In-memory database (array of products)
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 75000, stock: 10 },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, stock: 25 },
  { id: 3, name: "Chair", category: "Furniture", price: 3000, stock: 15 },
  { id: 4, name: "hh", category: "Furniture", price: 7000, stock: 18 }
];

let nextId = 4;


app.get('/products', (req, res) => {
  res.json({
    count: products.length,
    data: products
  });
});


app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  res.json(product);
});


app.post('/products', (req, res) => {
  const { name, category, price, stock } = req.body;

  if (!name || !category) {
    return res.status(400).json({ error: "Name and category are required" });
  }

  const newProduct = {
    id: nextId++,
    name,
    category,
    price: price || 0,
    stock: stock || 0
  };

  products.push(newProduct);

  res.status(201).json({ message: "Product created!", data: newProduct });
});


app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const { name, category, price, stock } = req.body;

  if (!name || !category) {
    return res.status(400).json({ error: "Name and category are required" });
  }

  products[index] = {
    id,
    name,
    category,
    price: price || 0,
    stock: stock || 0
  };

  res.json({ message: "Product updated!", data: products[index] });
});


app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const deleted = products.splice(index, 1)[0];

  res.json({ message: "Product deleted!", data: deleted });
});


app.listen(9000, () =>
  console.log(" Product API running at http://localhost:9000")
);
