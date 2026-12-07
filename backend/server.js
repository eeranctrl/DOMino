import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = 3000;
const backendDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendDirectory = path.resolve(backendDirectory, '../frontend');

app.use(express.static(frontendDirectory));

app.listen(port, () => {
  console.log(`DOMino is running at http://localhost:${port}`);
});