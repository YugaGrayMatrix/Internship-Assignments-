import pino from "pino";

export const pinoLogger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: {
    paths: ["password", "*.password", "req.body.password"],
    censor: "[Redacted]",
  },  
});