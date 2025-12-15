const express =require('express')
const path=require('path')
const app=express()
const PORT=process.env.PORT || 3500;

app.get('^/$ | index(.html)?',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','index.html'))
})
app.get('/new-page',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','new-page.html'))
})
app.get('/hello',(req,res,next)=>{
    console.log('hello')
    next()
},(req,res)=>{
    res.send('welcome')
})
app.get('/*',(req,res)=>{
    res.status(404).sendFile(path.join(__dirname,'views','404.html'))
})
app.get('/old-page',(req,res)=>{
    res.redirect(301,'new-page.html')
})



app.listen(PORT,(err)=>{
    if(err) throw err;
    else {
        console.log("server running on port http://localhost:"+PORT)
    }
})

