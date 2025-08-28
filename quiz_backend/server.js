
    // const express = require('express');
    // const app = express();
    // const PORT = 3000;

    // app.get('/', (req, res) => {
    //   res.send('Hello, Express!');
    // });

    // const userRoutes = require('./routes/homeRoutes');
    // app.use('/api/categories', homeRoutes);

    // app.listen(PORT, () => {
    //   console.log(`Server is running on http://localhost:${PORT}`);
    // });


const express = require("express");
const quizData = require("./quizData")
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());

app.get("/quiz", (req, res) => {
  res.json(quizData);
});

app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`);
});
