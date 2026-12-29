// Prints method, URL, status code and time of every request.
// "finish" fires when the response has been sent, so the status is final.
function requestLogger(req, res, next) {
  const start = Date.now();

  res.on("finish", () => {
    const time = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${time}ms`);
  });

  next();
}

module.exports = requestLogger;
