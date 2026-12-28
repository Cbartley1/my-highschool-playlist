import express from 'express';
import path from 'path';
import { playlist } from '../public/data.js';

const app = express();

const PORT = 8000;
 
const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.get('/Tracks', (req, res) => {
    res.status(200).json(playlist);
})

app.listen(PORT, () => {
    console.log('Server is running on PORT:', PORT);
});