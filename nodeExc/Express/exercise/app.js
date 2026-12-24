import express from "express";
import { allRoutes } from "./src/routes/allRoutes.js"

import dotenv from "dotenv";
dotenv.config();

const app = express();


async function main() {
    app.use(express.json());

    app.use("/", allRoutes);

    try {
        app.listen(process.env.PORT, () => {
            console.log(`Server running on http://localhost:5873`);
        });
    } catch (error) {
        console.log("Error", error.message)
    }
}main()
