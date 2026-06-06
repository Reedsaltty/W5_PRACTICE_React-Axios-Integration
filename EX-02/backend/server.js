import express from 'express';
import routerPath from './routes/articleroute.js'
import cors from 'cors'


const app = express();

const PORT = 3000;
app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
    res.json({message : 'express server'})
});

app.use(routerPath)

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
