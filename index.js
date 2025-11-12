// index.js
// where your node app starts

require('dotenv').config();
var express = require('express');
var app = express();
var cors = require('cors');

// enable CORS so that your API is remotely testable by FCC
app.use(cors({ optionsSuccessStatus: 200 }));

// serve static files
app.use(express.static('public'));

// root route
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// sample API endpoint
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

// FCC project route: Request Header Parser
app.get('/api/whoami', (req, res) => {
  const ipaddress = req.headers['x-forwarded-for']
    ? req.headers['x-forwarded-for'].split(',')[0]
    : req.socket.remoteAddress.replace(/^::ffff:/, '');

  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({ ipaddress, language, software });
});

// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
