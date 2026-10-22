//This Is The File for The EXPRESS SERVER//

const express=require("express");
const app=express();
const PORT=3000;

app.get('/', (req, res) => {
    res.send('The Veil server is running.');
});

app.get('/api', (req, res) => {
  res.send('Welcome to THE VEIL API!');
});


app.listen(PORT, () => {console.log(`Server is running on port ${PORT}`);})