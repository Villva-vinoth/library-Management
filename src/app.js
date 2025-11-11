const express = require('express');
const cors = require('cors');
const baseRoutes = require('./routes/base.routes');
const {errorHandler} = require('./middleware/ErrorHandler');
const {connectDb} = require('./config/db.config');

const app = express();

app.use(cors());
app.use(express.json());

// check app status
app.get('/', (req, res) => {
    res.send('Library API is running');
});

// routes to access the apis
app.use('/api',baseRoutes);

// error handling
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    // connect to database
    connectDb();
});