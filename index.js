// Todo App - basic Express server setup
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./App/routes/web/todoRoutes');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/',router);
app.use('/web/api/todo',router);



mongoose.connect(process.env.DBURL)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});