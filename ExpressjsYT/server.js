const express = require('express');
const path = require('path');
const app = express();
const logEvents=require('./logEvents')
const PORT = process.env.PORT || 3500;

app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(express.static(path.join('./public')))

//custom middleware
app.use((req,res,next)=>{
    const msg=`${req.method}\t${req.path}\n`;
    logEvents(msg);
    next();
})

app.get(/^\/$|\/index(.html)?/, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get(/^\/new-page(.html)?\/?$/, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'new-page.html'));
});


app.get('/hello', (req, res, next) => {
    console.log('hello');
    next();
}, (req, res) => {
    res.send('welcome');
});

app.get('/old-page', (req, res) => {
    res.redirect(301,'/new-page');
});

app.get(/.*/, (req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
