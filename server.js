import 'dotenv/config';
import express from 'express';

const port = process.env.PORT;
const app = express ();

app.use(express.json())

app.get("/", (req, res) => {
     res.json({
         teste: "Olá internet"

     });
});

app.listen(port); 