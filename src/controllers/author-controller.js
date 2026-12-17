import { author } from '../models/Author.js';

export class AuthorController {
    static async listAuthor (req, res) {
        try {
            const authorList = await author.find({});
            res.status(200).json(authorList)
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async getAuthorById (req, res) {
        try {
            const book = await author.findById(req.params.id);
            res.status(200).json(book);
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async createNewAuthor (req, res) {
        try {
            await author.create(req.body);
            res.status(201).json(
                {
                    code: 201,
                    message: "Author successfully registered"
                });
        } catch (error) {
            res.status(500).json(
                {
                    code: 500,
                    message: error,
                });
        }
        
    }

    static async updateAuthorById (req, res) {
        try {
            await author.findByIdAndUpdate(req.params.id, req.body);
            res.status(200).json(
                {
                    code: 200,
                    message: "Author successfully updated"
                });
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }

    static async deleteAuthor (req, res) {
        try {
            await author.findByIdAndDelete(req.params.id);
            res.status(204).json(
                {
                    code: 204,
                    message: "Author successfully updated"
                });
        } catch (error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}