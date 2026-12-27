export function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      // const issues = result.error.issues.map((issue) => ({
      //   field: issue.path.join("."),
      //   message: issue.message,
      // }));

      return res
        .type("application/problem+json")
        .status(400)
        .json({
          type: "https://zod.dev/",
          title: "Validation Error",
          status: 400,
          detail: "Invalid URL parameters",
          instance: req.originalUrl,
          // errors: issues,
        });
    }

    req.params = result.data;
    next();
  };
}