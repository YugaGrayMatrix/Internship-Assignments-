import express from "express";
import helmet from "helmet";
import { generalRoutes } from "./src/routes/generalRoutes.js";
import { ownerRoutes } from "./src/routes/ownerRoutes.js";
import { adminRoutes } from "./src/routes/adminRoutes.js";
import morgan from 'morgan';
import { cleanEnv, port, str } from "envalid";
import cors from "cors";
import compression from "compression";
import monitoring from "express-status-monitor";


import dotenv from "dotenv";
dotenv.config();

const env = cleanEnv(process.env, {
    PORT: port(),
    DEMO_USER: str(),
    DEMO_PASS: str()
})

console.log("All environment variable verified ✅")

const app = express();
app.use(monitoring());
app.use(cors({
    origin: "http://127.0.0.1:5500",
    credentials: true,
}))


async function main() {
    app.use(express.json()); //Built-in middleware
    app.use(express.urlencoded({ extended: false})); //For parsing the form type into backend
    app.use(compression()); //Built-in middleware 
    app.use(helmet()); //Built-in middleware 
    app.use(morgan("dev")); //Third party middleware logs HTTP commands to make debugging easier

    app.use("/", generalRoutes);
    app.use("/admin", adminRoutes);
    app.use("/owner", ownerRoutes); //owner route consist one route lvl middleware

    app.use("/{*splat}", (req, res, next) => {
      const err = new Error(`Can't find ${req.originalUrl} on the server`);
      err.statusCode = 404;
      next(err);
    });

    // 3. centralized error handling 
    app.use((err, req, res, next) => {
      err.statusCode = err.status || 500;
      if (err.statusCode === 415){
        return res.status(415).json({
          type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/415",
          title: "Unsupported Media Type",
          status: 415,
          detail: "The request media type is not supported.",
          instance: req.originalUrl,
        });       
      }
      res.status(err.statusCode).json({
        type:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404`,
        title: `Can't find on the server`,
        status: 404,
        detail: `requested route is not define on server`,
        instance: `${req.originalUrl}`
      });
    });

    try {
        app.listen(process.env.PORT, () => {
            console.log(`Server running on http://localhost:${process.env.PORT} ✅`);
        });
    } catch (error) {
        console.log("Error", error.message)
    }
}main()
