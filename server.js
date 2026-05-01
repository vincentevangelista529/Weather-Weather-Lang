require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/weather', async function(req, res){
  const city = req.query.city;
  const apiKey = process.env.API_KEY;

  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
  const data = await response.json();

  res.json(data);

});

app.listen(8000, function(){
  console.log('server running on http://localhost:8000');
}) 