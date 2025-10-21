export const errorHandler = (err, _req, res, _next) => {
  console.error(err);
  if (err.code === "P2002") {
    return res.status(409).json({ message: "Duplicate unique value" });
  }
  res.status(500).json({ message: "Internal server error" });
};
