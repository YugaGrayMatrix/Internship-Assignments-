import { pinoLogger } from "../config/pinoLogger.js"
// import pino from "pino";
// const logger = pino();

export function ownerAuth(req, res, next) {
  const { user, password } = req.body ?? {};

  if (!user || !password) {
    return res
    .status(422)
    .type("application/problem+json")
    .json({
      type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/400",
      title: "Unprocessable Content",
      status: 422,
      detail: "Both 'user' and 'password' are required in the request body.",
      instance: req.originalUrl,
      errors: [
        { field: "user", reason: "required" },
        { field: "password", reason: "required" },
      ],
    });
  }

  const VALID_USER = process.env.DEMO_USER;
  const VALID_PASS = process.env.DEMO_PASS;

  if (user !== VALID_USER || password !== VALID_PASS) {
    return res.status(401).type("application/problem+json").json({
      type: "about:blank",
      title: "Unauthorized",
      status: 401,
      detail: "Invalid user or password.",
      instance: req.originalUrl,
    });
  }

  // logger.info({ user }, "Owner logged in");
  pinoLogger.info({user, password}, "owner logged in successfully")
  next();
}