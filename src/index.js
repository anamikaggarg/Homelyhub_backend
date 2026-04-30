import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from './utils/db.js';
import { router } from './routes/userRoutes.js';
import { propertyRouter } from './routes/propertyRouter.js';
import { bookingRouter } from './routes/bookingRouter.js';

// 1. Load Environment Variables
dotenv.config();

const app = express();

// 2. CORS Configuration (Fixed)
// Localhost aur Render ke frontend dono ko allow karne ke liye
const allowedOrigins = [
    "http://localhost:5173", 
    process.env.ORIGIN_ACCESS_URL
];

app.use(cors({
    origin: function (origin, callback) {
        // Postman (no origin) aur allowed list ko permit karein
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

// 3. Standard Middlewares
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use(cookieParser());

// 4. Database Connection
connectDB();

// 5. API Routes
app.use('/api/v1/rent/user', router);
app.use('/api/v1/rent/listing', propertyRouter);
app.use('/api/v1/rent/user/booking', bookingRouter);

// 6. Health Check Route (Isse pata chalega server live hai)
app.get("/", (req, res) => {
    res.status(200).json({ message: "HomelyHub Backend is Live!" });
});

// 7. Port Binding (Render ke liye '0.0.0.0' zaroori hai)
const port = process.env.PORT || 8080;
app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port: ${port}`);
});