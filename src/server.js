import express from 'express';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT ?? 3000;
const __dirname = import.meta.dirname;

app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "public")));

app.listen(PORT);
