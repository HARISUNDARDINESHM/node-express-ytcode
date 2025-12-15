const http=require('http')
const PORT=3000
const fs=require('fs')
const path=require('path')
const server=http.createServer((req,res)=>{
    fs.readFile('index.html',(err,data)=>{
        if(err) {
            res.writeHead(404,{'Content-Type':'text/plain'})
            res.write('page not found')
        } else {
            res.writeHead(200,{"Content-Type":'text/html'})
            res.write(data)
        }
        res.end()
    })
})
server.listen(PORT,(err)=>{
    if(err) throw err;
    else console.log('server is running on http:localhost:'+PORT)
}
)