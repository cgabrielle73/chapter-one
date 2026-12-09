import express from 'express';

const app = express();

app.get("/", (req, res) => {
    res.status(200).send("Initial Chapter One page")
})

export default app;