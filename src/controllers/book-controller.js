import { author } from '../models/Author.js';
import { books } from '../models/Books.js';


export class BookController {
    static async listBooks (req, res) {
        try {
            const booksList = await books.find({});
            res.status(200).json(booksList)
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async getBookById (req, res) {
        try {
            const book = await books.findById(req.params.id);
            res.status(200).json(book);
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async createNewBooks (req, res) {
        const { authorId, ...rest } = req.body;
        try {
            const findAuthorById = await author.findById(authorId);

            const finalBookObject = {
                ...rest,
                author: { ...findAuthorById._doc }
            };
            await books.create(finalBookObject);
            res.status(201).json(
                {
                    code: 201,
                    message: "Book successfully registered"
                });
        } catch (error) {
            res.status(500).json(
                {
                    code: 500,
                    message: error,
                });
        }
        
    }

    static async updateBookById (req, res) {
        try {
            await books.findByIdAndUpdate(req.params.id, req.body);
            res.status(200).json(
                {
                    code: 200,
                    message: "Book successfully updated"
                });
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async deleteBook (req, res) {
        try {
            await books.findByIdAndDelete(req.params.id);
            res.status(204).json(
                {
                    code: 204,
                    message: "Book successfully updated"
                });
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async findBooksByAuthor (req, res) {
        try {
            const searchResult = await books.find({ 
                "author.name" : req.query.author
            })
            res.status(201).json(searchResult);
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}