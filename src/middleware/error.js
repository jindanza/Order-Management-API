export function notFound(req, res, next) {
  res.status(404).json({ message: "Not found" });
}

export function errorHandler(err, req, res, next) {
  if (err?.name === "SequelizeValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors.map((e) => ({ field: e.path, message: e.message })),
    });
  }

  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
}
