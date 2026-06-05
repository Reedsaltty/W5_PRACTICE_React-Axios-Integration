import express from 'express';
import routerPath from './routes/articleroute.js'

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.json({message : 'express server'})
});


app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

app.use(routerPath)