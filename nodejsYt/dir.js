const fs=require('fs')
if(!fs.existsSync('./new')){
fs.mkdir('./new',(err)=>{
    if(err) throw err;
    console.log("directory created")
})
}
const fsPromises=require('fs').promises

const dirOp=async()=>{
    try{
        await fsPromises.rmdir('./new');
        console.log("remove")
        await fsPromises.mkdir('./new');
        await fsPromises.writeFile('./new/newFile.txt',"good morning")
        console.log('file created')
    }
    catch(err){
        console.error(err);
    }
}
dirOp()