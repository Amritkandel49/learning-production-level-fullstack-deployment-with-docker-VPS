import express from"express";
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors([
    {
        origin: [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://localhost:5174',
            'http://192.168.0.154:5174',
        ],
        credentials: true
    }
]));


// add routes here
const PORT = 5000;
app.listen(PORT,'0.0.0.0', (req, res) => {
    console.log(`Server is running at http://localhost:${PORT}`)
});

app.get('/api/message', (req, res) => {
    res.json({
        message: "Hello from the server!"
    })
})