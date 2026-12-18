module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Server error';
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  if (err.code === 11000) {
    status = 409;
    message = 'A record with that value already exists';
  }
  if (process.env.NODE_ENV !== 'test') console.error(err);
  res.status(status).json({ message });
};
