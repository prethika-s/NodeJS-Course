const http = require('http');

const server = http.createServer((req, res)=>{
    if(req.url === '/'){
        return res.end('Hello, welcome to our home page')
    }

    if(req.url === '/about') {
        return res.end('THis is a dummy page')
    }
    res.end(`<h1> oops! </h1>
        <p>We cant Seem to find the page yu are looking for</p>
        <a href="/"> Home page </a>
        `)
})

server.listen(5000)