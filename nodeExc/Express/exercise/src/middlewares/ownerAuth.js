export function ownerAuth(req, res, next) {
  const { user, password } = req.body ?? {};

  if (!user || !password) {
    return res.status(400).type("application/problem+json").json({
      type: "about:blank",
      title: "Bad Request",
      status: 400,
      detail: "Both 'user' and 'password' are required in the request body.",
      instance: req.originalUrl,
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

  next();
}