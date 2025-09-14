const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
	console.log(req.url); 
	let filePath = '';
	let contentType = 'text/html';
	switch (req.url) {
		case '/':
			filePath = path.join(__dirname, 'index.html');
			break;
		case '/about':
			filePath = path.join(__dirname, 'about.html');
			break;
		case '/contact':
			filePath = path.join(__dirname, 'contact.html');
			break;
		default:
			res.statusCode = 404;
			res.setHeader('Content-Type', contentType);
			res.end('<h1>404 Error</h1>');
			return;
	}

	fs.readFile(filePath, (err, data) => {
		if (err) {
			res.statusCode = 500;
			res.setHeader('Content-Type', contentType);
			res.end('<h1>500 Error</h1>');
		} else {
			res.statusCode = 200;
			res.setHeader('Content-Type', contentType);
			res.end(data);
		}
	});
});

server.listen(3000, () => {
	console.log(`Server running at http://localhost:3000/`);
});
