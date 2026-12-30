
const logger = (req, res, next) => {
  const startTime = Date.now();

  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`
  );

  res.on("finish", () => {
    const duration = Date.now() - startTime;

    console.log(
      `[${res.statusCode}] ${req.method} ${req.originalUrl} - ${duration}ms`
    );
  });

  next();
};

module.exports = logger;
