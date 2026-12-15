export const requireAuthorId = (req, res, next) => {
  const authorId = req.header("authorId");

  if (!authorId) {
    return res
      .status(400)
      .type("text/plain")
      .send("Header 'authorId' is missing");
  }

  res.locals.authorId = authorId;
  next();
};
