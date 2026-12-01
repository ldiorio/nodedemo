var http = require('http');
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  console.log('The url is: ' + req.url);
  mypath = req.url.split('?')[0]
  console.log("The path is: " + mypath)
  if (mypath == "/")
{
	  res.write("<h1>Home</h1>");
	  res.write("<form method='get' action='/process'>")
	  res.write(" enter a number <input type='text' name='num' />")
          res.write("<br /><input type='submit' />")
}
  else if (mypath == "/about")
{
	  res.write ("<h1>About</h1>");
	  res.write ("<a href='http://localhost:8080/'>Go Home</a>")
}
else if (mypath == "/process")
{
	  res.write ("<h1>Process the Form</h1>");
	  res.write ("<a href='http://localhost:8080/'>Go Home</a>")
}

  else
	res.write ("<h1>404: page not found</h1>");

  res.end();
}).listen(8080);
