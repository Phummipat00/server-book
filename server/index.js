require('dotenv').config();
const express = require('express');
const app = express();
const bookRouter = require('./routers/book.router');
app.use(express.json());
app.use('/api/books', bookRouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Book server running on port ${PORT}`);
});
