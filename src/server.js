import express from 'express';
import path from 'node:path';
import fs from 'node:fs';

const app = express();
const PORT = process.env.PORT ?? 3000;
const __dirname = import.meta.dirname;

app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "public")));

app.get('/api/produtos', async (req, res) =>{
  const conteudo = await fs.promises.readFile(path.join(__dirname, 'data', 'produtos.json'), 'utf8');
  const dados = JSON.parse(conteudo);
  res.status(200).json(dados);
});

app.listen(PORT);
