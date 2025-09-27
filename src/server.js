import express from 'express'
import cors from 'cors'
import morgan from 'morgan';
import { config } from './core/config.js'
import { connectDB } from './core/db.js'
import StudentRoutes from './routes/student.route.js'

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'))

// connection to db
await connectDB();

// routes
app.use('/api/students/', StudentRoutes)


// NotFound
app.use((req, res, next) => {
    return res.status(404).json({ message: `❌ Not Found: ${req.originalUrl}` })
})

// Error Handler
app.use((err, req, res, next) => {
    console.error("❌ Error:", err.message);
    res.status(500).json({
        message: "Internal Server Error",
        error: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
});


// Start server
app.listen(config.port, () => {
    console.log(`✅ Server running at http://localhost:${config.port}`);
})