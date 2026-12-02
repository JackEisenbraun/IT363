
require('dotenv').config();
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');
const PORT = 3000;



const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/faqSearch', function (req, res) {
  const searchText = req.query.q;
  console.log('Search Received: ' + searchText);
  res.json({received: searchText})
});
app.get('/webInfoSearch', function (req, res) {
  const searchText = req.query.q;
  console.log('Search Received: ' + searchText);
  res.json({received: searchText})
});
app.get('/imageSearch', function (req, res) {
  const searchText = req.query.q;
  console.log('Search Received: ' + searchText);
  res.json({received: searchText})
});


app.listen(PORT, function () {
  console.log('Server running on port ' + PORT)
});

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/adminPanel', (req, res) => {
  res.sendFile(path.join(__dirname, 'adminPanelMain.html'));
});

app.get('/api/test', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM faq LIMIT 5');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Could not load database' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
