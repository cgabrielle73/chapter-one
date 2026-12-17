import mongoose from "mongoose";
import { authorSchema } from "../models/Author.js"

const bookSchema = new mongoose.Schema({
    book: {type: String, required: true},
    author: authorSchema,
    editor: {type: String, required: true},
    review: {type: Number},
    pages: {type: Number},
}, {versionKey: false});

export const books = mongoose.model("books", bookSchema);