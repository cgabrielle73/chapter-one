import express from 'express';
import { BookController } from '../controllers/book-controller.js';

const routes = express.Router();

routes.get("/books" , BookController.listBooks);
routes.get("/books/search", BookController.findBooksByAuthor); 
routes.get("/books/:id", BookController.getBookById);
routes.post("/books", BookController.createNewBooks);
routes.patch("/books/:id", BookController.updateBookById); 
routes.delete("/books/:id", BookController.deleteBook); 

export default routes;