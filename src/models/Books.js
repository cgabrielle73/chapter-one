import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    book: {type: String, required: true},
    author: {type: String, required: true},
    editor: {type: String, required: true},
    review: {type: Number},
    pages: {type: Number},
}, {versionKey: false});

export const books = mongoose.model("books", bookSchema);