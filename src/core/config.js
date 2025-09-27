import 'dotenv/config.js'

const required = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASS", "PORT", "NODE_ENV"];

for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`❌ Missing required environment variable: ${key}`);
    }
}


export const config = {
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 8000,

    db: {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        pass: process.env.DB_PASS,
        dialect: "mysql",
    },

    jwtSecret: process.env.JWT_SECRET || "default_secret", // optional
};
