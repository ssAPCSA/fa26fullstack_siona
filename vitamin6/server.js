require('dotenv').config();

const express = require('express');
const app = express();
app.set('view engine', 'ejs');
const PORT = 3000;

// Allow the server to parse JSON request bodies
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hello World");
});

let books = [
    { id: 1, title: "The Great Gatsby" },
    { id: 2, title: "1984" }
];
// GET: Fetch all books
app.get('/books', (req, res) => {
    res.json(books);
});
// POST: Add a new book
app.post('/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        title: req.body.title
    };

    books.push(newBook);
    res.status(201).json(books);
});
// PATCH: Update a book's title by ID
app.patch('/books/:id', (req, res) => {
    const { id } = req.params;
    const { title } = req.body;

    const book = books.find(book => book.id === Number(id));

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    book.title = title;
    res.json(book);
});

// DELETE: Remove a book by ID
app.delete('/books/:id', (req, res) => {
    const { id } = req.params;

    books = books.filter(book => book.id !== Number(id));

    res.json(books);
});

// Render the books EJS template
app.get('/books/view', (req, res) => {
    res.render('books', { books: books });
});

app.get('/secrets', (req, res) => {
    res.send(process.env.SPOTIFY_KEY);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});