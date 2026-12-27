import express from 'express';
import path from 'path';
import playlist from './data';

const app = express();

const PORT = 8000;
 
const __dirname = path.resolve();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});


app.listen(PORT, () => {
    console.log('Server is running on PORT:', PORT);
});