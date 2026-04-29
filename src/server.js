const app = require('./app');
const connectDB = require('./config/db');
connectDB();
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on http://localhost:${PORT}`);
});
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
 
  server.close(() => process.exit(1));
});