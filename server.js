const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect('mongodb+srv://rmd693622_db_user:<db_RAKIB7014126>@cluster0.pev2eli.mongodb.net')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log('DB Error:', err));

app.get('/', (req, res) => {
  res.send('LBHR Server Running');
});

app.listen(5000, () => {
  console.log('LBHR Server Started On 5000');
})