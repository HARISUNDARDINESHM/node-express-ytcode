const fs =require('fs')
const path=require('path')

const rs=fs.createReadStream(path.join(__dirname,'files','file1.txt'),{encoding:'utf8'})
const ws=fs.createWriteStream(path.join(__dirname,'files','file2.txt'))

rs.on('data',datachunck=>{
    ws.write(datachunck)
})
//rs.pipe(ws) 