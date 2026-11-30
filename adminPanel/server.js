const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;


app.use(express.static(path.join(__dirname, 'public')));
app.get('/adminPanel', (req, res) => {
  res.sendFile(path.join(__dirname, 'adminPanelMain.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
