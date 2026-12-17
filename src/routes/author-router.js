import express from 'express';
import { AuthorController } from '../controllers/author-controller.js';

const routes = express.Router();

routes.get("/author" , AuthorController.listAuthor);
routes.get("/author/:id", AuthorController.getAuthorById);
routes.post("/author", AuthorController.createNewAuthor);
routes.patch("/author/:id", AuthorController.updateAuthorById); 
routes.delete("/author/:id", AuthorController.deleteAuthor); 

export default routes;