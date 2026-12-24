import express from "express";
import { allRoutes } from "./src/routes/allRoutes.js"

import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use("/", allRoutes);

async function main() {
    try {
        app.listen(process.env.PORT, () => {
            console.log(`Server running on http://localhost:5873`);
        });
    } catch (error) {
        console.log("Error", error.message)
    }
}main()
