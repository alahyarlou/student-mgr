import { Sequelize } from "sequelize";

import { config } from "./config.js";

export const sequelize = new Sequelize(
    config.db.name,
    config.db.user,
    config.db.pass, {
    host: config.db.host,
    port: config.db.port,
    dialect: "mysql",
    logging: false
});

export async function connectDB() {
    try {
        await sequelize.authenticate();
        console.log("✅ Connection has been established successfully.");

        await sequelize.sync({ alter: true });

        console.log("✅ All models were synchronized successfully.");
    } catch (error) {
        console.error("❌ Unable to connect to the database:", error);
    }
}
