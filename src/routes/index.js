import express from "express";
import books from "./book-router.js";
import author from "./author-router.js"

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("Initial Chapter One page"));
    app.use(express.json(), books, author);
};

export default routes;
