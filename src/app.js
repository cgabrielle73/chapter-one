import express from 'express';
import databaseConnection from './config/db-connection.js';
import { books } from './models/Books.js';

const app = express();
app.use(express.json());

const dbConnection = await databaseConnection();

dbConnection.on("error", (error) => {
    console.error("An error occurred: ,", error);
});

dbConnection.once("open", () => {
    console.log("Connection open");
});

const findBookById = (id) => {
    return books.findIndex(book => Number(id) === book.id)
};

app.get("/", (req, res) => {
    res.status(200).send("Initial Chapter One page")
});

app.get("/books", async (req, res) => {
    const booksList = await books.find({});
    res.status(200).json(booksList)
});

app.get("/books/:id", (req, res) => {
    const bookIndex =  findBookById(req.params.id);
    bookIndex ? res.status(200).json(books[bookIndex]) : res.status(404).send("No book found with the provided ID");
});

app.post("/books", (req, res) => {
    books.push(req.body);
    res.status(201).json(
        {
            code: 201,
            message: "Book successfully registered"
        });
});

app.patch("/books/:id", (req, res) => {
    const bookIndex = findBookById(req.params.id);
    books[bookIndex].book = req.body.books;
    res.status(200).json(
        {
            code: 200,
            message: "Book successfully updated"
        });
});

app.delete("/books/:id", (req, res) => {
    const bookIndex = findBookById(req.params.id);
    books.splice(bookIndex, 1);
    res.status(204).send();
});

export default app;