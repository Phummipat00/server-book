const http = require('http');

const serverUrl = 'http://server:3000';

http.get(serverUrl, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Response from server:', data);
  });
}).on('error', err => {
  console.error('Error:', err.message);
});
